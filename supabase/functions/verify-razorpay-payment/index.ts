/**
 * verify-razorpay-payment — Supabase Edge Function.
 *
 * Verifies the Razorpay checkout signature server-side:
 *   HMAC_SHA256(order_id + "|" + payment_id, RAZORPAY_KEY_SECRET)
 * A booking is only treated as paid when this returns { verified: true }.
 *
 * On success it also tries to record the booking in the existing
 * `contact_submissions` table (name/email/message) using the service
 * role key Supabase injects into Edge Functions. If recording fails,
 * verification still succeeds and `recorded` is false.
 *
 * Required Supabase secret: RAZORPAY_KEY_SECRET (never in chat/repo).
 */
import { corsHeaders, json } from '../_shared/cors.ts'

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

async function expectedSignature(secret: string, orderId: string, paymentId: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${orderId}|${paymentId}`))
  return Array.from(new Uint8Array(mac))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

async function recordBooking(body: Record<string, unknown>, orderId: string, paymentId: string): Promise<boolean> {
  const supabaseUrl = Deno.env.get('SUPABASE_URL')?.trim()
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')?.trim()
  const name = typeof body.customer_name === 'string' ? body.customer_name.trim() : ''
  const email = typeof body.customer_email === 'string' ? body.customer_email.trim() : ''
  if (!supabaseUrl || !serviceKey || !name || !email) return false
  const phone = typeof body.customer_phone === 'string' ? body.customer_phone.trim() : ''
  const items = typeof body.items_summary === 'string' ? body.items_summary.trim() : ''
  const amount = typeof body.amount_inr === 'number' ? body.amount_inr : null
  const total = typeof body.total_inr === 'number' ? body.total_inr : null
  const balance = typeof body.balance_inr === 'number' ? body.balance_inr : null
  const booking = (body.booking ?? {}) as Record<string, unknown>
  const b = (key: string, max: number) =>
    typeof booking[key] === 'string' ? (booking[key] as string).trim().slice(0, max) : ''
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/contact_submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name: name.slice(0, 120),
        email: email.slice(0, 160),
        service: 'Token booking paid (Razorpay)',
        message: [
          'Token booking paid via Razorpay. Date locked — team to confirm date & time on email and WhatsApp.',
          items ? `Items: ${items.slice(0, 500)}` : '',
          total ? `Estimated total: INR ${total}` : '',
          amount ? `Token paid: INR ${amount}` : '',
          balance !== null ? `Balance payable later: INR ${balance}` : '',
          phone ? `Phone/WhatsApp: ${phone.slice(0, 20)}` : '',
          b('address', 300) ? `Address: ${b('address', 300)}` : '',
          b('shootLocation', 150) ? `Shoot location: ${b('shootLocation', 150)}` : '',
          b('purpose', 200) ? `Purpose: ${b('purpose', 200)}` : '',
          b('preferredDate', 20) ? `Preferred date: ${b('preferredDate', 20)}` : '',
          b('preferredTime', 20) ? `Preferred time: ${b('preferredTime', 20)}` : '',
          b('notes', 500) ? `Notes: ${b('notes', 500)}` : '',
          `Order ID: ${orderId}`,
          `Payment ID: ${paymentId}`,
        ]
          .filter(Boolean)
          .join('\n'),
      }),
    })
    return response.ok
  } catch {
    return false
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders(req) })
  if (req.method !== 'POST') return json(req, { error: 'Method not allowed' }, 405)

  const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET')?.trim()
  if (!keySecret) return json(req, { error: 'Online payment is not configured yet.' }, 503)

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return json(req, { error: 'Invalid request.' }, 400)
  }

  const orderId = typeof body.razorpay_order_id === 'string' ? body.razorpay_order_id : ''
  const paymentId = typeof body.razorpay_payment_id === 'string' ? body.razorpay_payment_id : ''
  const signature = typeof body.razorpay_signature === 'string' ? body.razorpay_signature : ''
  if (!orderId || !paymentId || !signature) {
    return json(req, { verified: false, error: 'Missing payment details.' }, 400)
  }

  const expected = await expectedSignature(keySecret, orderId, paymentId)
  const verified = timingSafeEqual(expected, signature.toLowerCase())
  if (!verified) return json(req, { verified: false }, 200)

  const recorded = await recordBooking(body, orderId, paymentId)
  return json(req, { verified: true, recorded, payment_id: paymentId })
})

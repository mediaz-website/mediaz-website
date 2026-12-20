/**
 * create-razorpay-order — Supabase Edge Function.
 *
 * Creates a Razorpay order server-side. The amount is recomputed from
 * item ids using the server catalog (_shared/catalog.ts); any amount
 * sent by the browser is ignored.
 *
 * Required Supabase secrets (Dashboard → Edge Functions → Secrets):
 *   RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
 * The secret must NEVER be in frontend code, chat, or this repo.
 */
import { computeTotalInr } from '../_shared/catalog.ts'
import { corsHeaders, json } from '../_shared/cors.ts'

const MAX_AMOUNT_INR = 1_000_000 // ₹10 lakh sanity cap per booking

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders(req) })
  if (req.method !== 'POST') return json(req, { error: 'Method not allowed' }, 405)

  const keyId = Deno.env.get('RAZORPAY_KEY_ID')?.trim()
  const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET')?.trim()
  if (!keyId || !keySecret) {
    return json(req, { error: 'Online payment is not configured yet.' }, 503)
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return json(req, { error: 'Invalid request.' }, 400)
  }

  const computed = computeTotalInr(body.items, body.package_id)
  if (!computed) return json(req, { error: 'Invalid package selection.' }, 400)
  if (computed.totalInr < 1 || computed.totalInr > MAX_AMOUNT_INR) {
    return json(req, { error: 'Amount out of range.' }, 400)
  }

  const amountPaise = Math.round(computed.totalInr * 100)
  const receipt = `mz-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`.slice(0, 40)
  const notes: Record<string, string> = {
    items: computed.summary.slice(0, 250),
  }
  if (typeof body.customer_name === 'string' && body.customer_name.trim()) {
    notes.customer_name = body.customer_name.trim().slice(0, 100)
  }
  if (typeof body.customer_phone === 'string' && body.customer_phone.trim()) {
    notes.customer_phone = body.customer_phone.trim().slice(0, 20)
  }

  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${btoa(`${keyId}:${keySecret}`)}`,
    },
    body: JSON.stringify({ amount: amountPaise, currency: 'INR', receipt, notes }),
  })

  if (!response.ok) {
    console.error('Razorpay order creation failed', response.status, await response.text())
    return json(req, { error: 'Could not start the payment. Please try again or book on WhatsApp.' }, 502)
  }

  const order = (await response.json()) as { id: string; amount: number; currency: string }
  return json(req, {
    order_id: order.id,
    amount: order.amount,
    currency: order.currency,
    key_id: keyId,
  })
})

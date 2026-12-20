/**
 * create-razorpay-order — Supabase Edge Function.
 *
 * Creates a Razorpay order server-side for the BOOKING TOKEN only
 * (BOOKING_TOKEN_PERCENT of the total — never the full amount). The
 * total is recomputed from item ids using the server catalog
 * (_shared/catalog.ts); any amount sent by the browser is ignored.
 *
 * Required Supabase secrets (Dashboard → Edge Functions → Secrets):
 *   RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
 * The secret must NEVER be in frontend code, chat, or this repo.
 */
import { BOOKING_TOKEN_PERCENT, computeTotalInr, tokenInrFor } from '../_shared/catalog.ts'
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

  const tokenInr = tokenInrFor(computed.totalInr)
  const balanceInr = Math.max(0, computed.totalInr - tokenInr)
  const amountPaise = Math.round(tokenInr * 100)
  const receipt = `mz-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`.slice(0, 40)
  const notes: Record<string, string> = {
    items: computed.summary.slice(0, 250),
    booking_type: `token_${BOOKING_TOKEN_PERCENT}_percent`,
    total_inr: String(computed.totalInr),
    token_inr: String(tokenInr),
    balance_inr: String(balanceInr),
  }
  const booking = (body.booking ?? {}) as Record<string, unknown>
  const noteFields: [string, string, number][] = [
    ['customer_email', 'email', 100],
    ['address', 'address', 200],
    ['shoot_location', 'shootLocation', 100],
    ['purpose', 'purpose', 100],
    ['preferred_date', 'preferredDate', 20],
    ['preferred_time', 'preferredTime', 20],
  ]
  for (const [noteKey, field, max] of noteFields) {
    const value = booking[field]
    if (typeof value === 'string' && value.trim()) notes[noteKey] = value.trim().slice(0, max)
  }
  const custName = typeof body.customer_name === 'string' && body.customer_name.trim()
    ? body.customer_name
    : typeof booking.fullName === 'string' ? booking.fullName : ''
  if (custName.trim()) notes.customer_name = custName.trim().slice(0, 100)
  const custPhone = typeof body.customer_phone === 'string' && body.customer_phone.trim()
    ? body.customer_phone
    : typeof booking.whatsapp === 'string' ? booking.whatsapp : ''
  if (custPhone.trim()) notes.customer_phone = custPhone.trim().slice(0, 20)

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
    total_inr: computed.totalInr,
    token_inr: tokenInr,
    balance_inr: balanceInr,
    token_percent: BOOKING_TOKEN_PERCENT,
  })
})

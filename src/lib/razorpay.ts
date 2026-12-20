/**
 * Razorpay checkout scaffold.
 *
 * How it goes live (no secrets in this repo, ever):
 * 1. Sanjay creates a Razorpay account and shares the Key ID (public)
 *    for the site env var VITE_RAZORPAY_KEY_ID. The Key Secret is given
 *    only through a secure entry and stored ONLY in the backend
 *    (Supabase Edge Function secrets) — never in chat or frontend code.
 * 2. A Supabase Edge Function named `create-razorpay-order` must:
 *    - receive { amount (paise), currency: 'INR', receipt, notes }
 *    - create the order with Razorpay using the secret, server-side
 *    - return { order_id, amount, currency }
 *    A second function (or the same flow) must verify the payment
 *    signature server-side before a booking is marked paid.
 * 3. Until VITE_RAZORPAY_KEY_ID is set, the UI falls back to WhatsApp
 *    booking and says online payment is coming soon. No fake success.
 */

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void }
  }
}

const KEY_ID = (import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined)?.trim()
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim()

export const razorpayConfigured = Boolean(KEY_ID)

function loadCheckoutScript(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true)
  return new Promise((resolve) => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(Boolean(window.Razorpay))
    script.onerror = () => resolve(false)
    document.head.appendChild(script)
  })
}

export type PayResult =
  | { status: 'not-configured' }
  | { status: 'error'; message: string }
  | { status: 'opened' }

/**
 * Opens Razorpay checkout (UPI QR, cards, netbanking) for a booking.
 * Amount is in INR; the order is created by the backend function so
 * the amount cannot be tampered with in the browser.
 */
export async function payWithRazorpay(options: {
  amountInr: number
  description: string
  customerName?: string
  customerContact?: string
  onSuccess: (paymentId: string) => void
}): Promise<PayResult> {
  if (!KEY_ID) return { status: 'not-configured' }
  if (!SUPABASE_URL) {
    return { status: 'error', message: 'Payment backend is not configured yet.' }
  }
  try {
    const orderResponse = await fetch(`${SUPABASE_URL}/functions/v1/create-razorpay-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(SUPABASE_ANON_KEY ? { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } : {}),
      },
      body: JSON.stringify({
        amount: Math.round(options.amountInr * 100),
        currency: 'INR',
        receipt: `mz-${Date.now()}`,
        notes: { description: options.description },
      }),
    })
    if (!orderResponse.ok) {
      return { status: 'error', message: 'Could not start the payment. Please book on WhatsApp instead.' }
    }
    const order = (await orderResponse.json()) as { order_id?: string; amount?: number; currency?: string }
    if (!order.order_id) {
      return { status: 'error', message: 'Could not start the payment. Please book on WhatsApp instead.' }
    }
    const loaded = await loadCheckoutScript()
    if (!loaded || !window.Razorpay) {
      return { status: 'error', message: 'Payment window could not load. Please book on WhatsApp instead.' }
    }
    const checkout = new window.Razorpay({
      key: KEY_ID,
      amount: order.amount ?? Math.round(options.amountInr * 100),
      currency: order.currency ?? 'INR',
      name: 'Mediazz Hub',
      description: options.description,
      order_id: order.order_id,
      prefill: { name: options.customerName ?? '', contact: options.customerContact ?? '' },
      theme: { color: '#8a5a1d' },
      handler: (response: { razorpay_payment_id?: string }) => {
        if (response.razorpay_payment_id) options.onSuccess(response.razorpay_payment_id)
      },
    })
    checkout.open()
    return { status: 'opened' }
  } catch {
    return { status: 'error', message: 'Could not start the payment. Please book on WhatsApp instead.' }
  }
}

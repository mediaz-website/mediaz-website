/**
 * Razorpay checkout (UPI QR, cards, netbanking).
 *
 * Flow: browser sends item ids → Supabase Edge Function
 * `create-razorpay-order` recomputes the amount server-side and creates
 * the order → Razorpay checkout opens → on success the browser calls
 * `verify-razorpay-payment`, which checks the signature server-side.
 * The booking is shown as paid ONLY after server verification.
 *
 * No secrets here, ever: only the public Key ID (VITE_RAZORPAY_KEY_ID).
 * The Key Secret lives only in Supabase Edge Function secrets.
 * Until the Key ID is set, the UI falls back to WhatsApp booking.
 */

type RazorpayInstance = {
  open: () => void
  on: (event: string, handler: (response: unknown) => void) => void
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance
  }
}

const KEY_ID = (import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined)?.trim()
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim()

export const razorpayConfigured = Boolean(KEY_ID && SUPABASE_URL)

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

function functionHeaders(): Record<string, string> {
  return {
    'Content-Type': 'application/json',
    ...(SUPABASE_ANON_KEY
      ? { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` }
      : {}),
  }
}

export type PayResult =
  | { status: 'not-configured' }
  | { status: 'error'; message: string }
  | { status: 'opened' }

export type BookingPayload = {
  fullName: string
  whatsapp: string
  email: string
  address: string
  shootLocation: string
  purpose: string
  preferredDate: string
  preferredTime: string
  notes: string
}

export async function payWithRazorpay(options: {
  /** Cart items (service id + qty). Amount is recomputed on the server. */
  items?: { id: string; qty: number }[]
  /** Or a ready package id from src/lib/packages.ts. */
  packageId?: string
  amountInr: number
  itemsSummary: string
  description: string
  customerName?: string
  customerContact?: string
  customerEmail?: string
  /** Full booking form details; sent to the server for order notes + record. */
  booking?: BookingPayload
  /** Estimated total and balance, for the booking record (token is charged). */
  totalInr?: number
  balanceInr?: number
  /** Called only after the server verifies the payment signature. */
  onVerified: (paymentId: string) => void
  /** Cancelled, failed, or verification could not confirm the payment. */
  onFailure: (message: string) => void
}): Promise<PayResult> {
  if (!KEY_ID) return { status: 'not-configured' }
  if (!SUPABASE_URL) {
    return { status: 'error', message: 'Payment backend is not configured yet.' }
  }
  try {
    const orderResponse = await fetch(`${SUPABASE_URL}/functions/v1/create-razorpay-order`, {
      method: 'POST',
      headers: functionHeaders(),
      body: JSON.stringify({
        items: options.items ?? [],
        package_id: options.packageId ?? '',
        customer_name: options.customerName ?? '',
        customer_phone: options.customerContact ?? '',
        booking: options.booking ?? null,
      }),
    })
    const order = (await orderResponse.json().catch(() => ({}))) as {
      order_id?: string
      amount?: number
      currency?: string
      key_id?: string
      error?: string
    }
    if (!orderResponse.ok || !order.order_id) {
      return {
        status: 'error',
        message: order.error ?? 'Could not start the payment. Please book on WhatsApp instead.',
      }
    }
    const loaded = await loadCheckoutScript()
    if (!loaded || !window.Razorpay) {
      return { status: 'error', message: 'Payment window could not load. Please book on WhatsApp instead.' }
    }

    let settled = false
    const checkout = new window.Razorpay({
      key: order.key_id ?? KEY_ID,
      amount: order.amount ?? Math.round(options.amountInr * 100),
      currency: order.currency ?? 'INR',
      name: 'Mediazz Hub',
      description: options.description,
      order_id: order.order_id,
      prefill: {
        name: options.customerName ?? '',
        contact: options.customerContact ?? '',
        email: options.customerEmail ?? '',
      },
      theme: { color: '#8a5a1d' },
      modal: {
        ondismiss: () => {
          if (!settled) {
            settled = true
            options.onFailure('Payment was cancelled. You can try again, or book on WhatsApp.')
          }
        },
      },
      handler: async (response: {
        razorpay_order_id?: string
        razorpay_payment_id?: string
        razorpay_signature?: string
      }) => {
        settled = true
        try {
          const verifyResponse = await fetch(`${SUPABASE_URL}/functions/v1/verify-razorpay-payment`, {
            method: 'POST',
            headers: functionHeaders(),
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id ?? order.order_id,
              razorpay_payment_id: response.razorpay_payment_id ?? '',
              razorpay_signature: response.razorpay_signature ?? '',
              customer_name: options.customerName ?? '',
              customer_phone: options.customerContact ?? '',
              customer_email: options.customerEmail ?? '',
              items_summary: options.itemsSummary,
              amount_inr: options.amountInr,
              total_inr: options.totalInr ?? null,
              balance_inr: options.balanceInr ?? null,
              booking: options.booking ?? null,
            }),
          })
          const result = (await verifyResponse.json().catch(() => ({}))) as { verified?: boolean }
          if (verifyResponse.ok && result.verified && response.razorpay_payment_id) {
            options.onVerified(response.razorpay_payment_id)
          } else {
            options.onFailure(
              'We could not verify this payment automatically. Please share your payment reference on WhatsApp and we will confirm your booking.',
            )
          }
        } catch {
          options.onFailure(
            'We could not verify this payment automatically. Please share your payment reference on WhatsApp and we will confirm your booking.',
          )
        }
      },
    })
    checkout.on('payment.failed', () => {
      if (!settled) {
        settled = true
        options.onFailure('The payment failed. No booking was made — please try again, or book on WhatsApp.')
      }
    })
    checkout.open()
    return { status: 'opened' }
  } catch {
    return { status: 'error', message: 'Could not start the payment. Please book on WhatsApp instead.' }
  }
}

/**
 * Server-side copy of packages & charges (INR).
 *
 * IMPORTANT: keep this in sync with src/lib/packages.ts whenever Sanjay
 * updates real prices. The order amount is ALWAYS recomputed here on the
 * server from item ids + quantities — the browser's amount is never
 * trusted, so nobody can tamper with the price they pay.
 */
export const SERVICE_CHARGES: Record<string, { name: string; charge: number; maxQty: number }> = {
  'shoot-half-day': { name: 'On-ground Shoot — Half Day', charge: 9999, maxQty: 6 },
  'shoot-full-day': { name: 'On-ground Shoot — Full Day', charge: 17999, maxQty: 6 },
  'reels-pack': { name: 'Edited Reels Pack', charge: 4999, maxQty: 10 },
  'photo-pack': { name: 'Edited Photos Pack', charge: 3999, maxQty: 10 },
  'brand-film': { name: 'Brand Film', charge: 24999, maxQty: 3 },
  'podcast-episode': { name: 'Podcast Episode', charge: 12999, maxQty: 8 },
  'ai-video': { name: 'AI Video', charge: 5999, maxQty: 20 },
  'ai-images': { name: 'AI Campaign Images', charge: 2999, maxQty: 10 },
  'ai-voiceover': { name: 'AI Voiceover', charge: 1499, maxQty: 20 },
  'social-month': { name: 'Social Media Management', charge: 14999, maxQty: 12 },
}

export const PACKAGE_PRICES: Record<string, { name: string; price: number }> = {
  'starter-content': { name: 'Starter Content', price: 14999 },
  'brand-growth': { name: 'Brand Growth', price: 29999 },
  'premium-campaign': { name: 'Premium Campaign', price: 74999 },
  'ai-media-monthly': { name: 'AI Media Monthly', price: 19999 },
}

/**
 * Booking token percent — MIRROR of BOOKING_TOKEN_PERCENT in
 * src/lib/packages.ts. Keep both in sync. The Razorpay order amount
 * is this percent of the server-computed total, never the full amount.
 */
export const BOOKING_TOKEN_PERCENT = 25

export function tokenInrFor(totalInr: number): number {
  return Math.round((totalInr * BOOKING_TOKEN_PERCENT) / 100)
}

export type OrderItem = { id: string; qty: number }

/** Recompute the total (INR) from item ids. Returns null on any invalid item. */
export function computeTotalInr(items: unknown, packageId: unknown): { totalInr: number; summary: string } | null {
  if (typeof packageId === 'string' && packageId) {
    const plan = PACKAGE_PRICES[packageId]
    if (!plan) return null
    return { totalInr: plan.price, summary: plan.name }
  }
  if (!Array.isArray(items) || items.length === 0 || items.length > 20) return null
  let total = 0
  const parts: string[] = []
  for (const raw of items) {
    const item = raw as Partial<OrderItem>
    if (typeof item?.id !== 'string' || typeof item?.qty !== 'number') return null
    const service = SERVICE_CHARGES[item.id]
    const qty = Math.floor(item.qty)
    if (!service || qty < 1 || qty > service.maxQty) return null
    total += service.charge * qty
    parts.push(`${service.name} x${qty}`)
  }
  if (total <= 0) return null
  return { totalInr: total, summary: parts.join(', ') }
}

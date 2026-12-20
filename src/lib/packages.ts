/**
 * PACKAGES & CHARGES — EDIT THIS FILE ONLY to update prices.
 *
 * TODO (Sanjay): Replace every SAMPLE price below with your real package
 * names, inclusions and charges. Nothing else needs to change — the
 * Packages page, custom builder, cart total and WhatsApp booking all
 * read from this file.
 *
 * While `PRICES_ARE_SAMPLE` is true, the website labels every price as a
 * sample price so visitors are not misled. Set it to false only when
 * the real charges below are final.
 */
export const PRICES_ARE_SAMPLE = true

/**
 * Booking token: visitors pay only this percent of the total on the
 * website to lock their date; the remaining balance is payable later
 * as discussed with the team. Change this ONE value (and its mirror
 * in supabase/functions/_shared/catalog.ts) to switch 20 / 25 / etc.
 */
export const BOOKING_TOKEN_PERCENT = 25

/** Split a total into token-to-pay-now and remaining balance (INR). */
export function tokenSplit(totalInr: number): { tokenInr: number; balanceInr: number } {
  const tokenInr = Math.round((totalInr * BOOKING_TOKEN_PERCENT) / 100)
  return { tokenInr, balanceInr: Math.max(0, totalInr - tokenInr) }
}

export type PackagePlan = {
  id: string
  name: string
  tagline: string
  /** Starting price in INR. SAMPLE until Sanjay confirms real charges. */
  startingPrice: number
  unit: string
  includes: string[]
  popular?: boolean
}

export const packages: PackagePlan[] = [
  {
    id: 'starter-content',
    name: 'Starter Content',
    tagline: 'For cafes, salons and small brands starting with reels.',
    startingPrice: 14999,
    unit: 'per shoot day',
    includes: ['Half-day on-ground shoot', '8–10 edited reels', '20 edited photos', 'Basic colour grade', 'Delivery in 5–7 days'],
  },
  {
    id: 'brand-growth',
    name: 'Brand Growth',
    tagline: 'A full content day for growing brands and properties.',
    startingPrice: 29999,
    unit: 'per shoot day',
    includes: ['Full-day on-ground shoot', '15–20 edited reels', '50 edited photos', '1 brand film (60–90 sec)', 'Delivery in 7–10 days'],
    popular: true,
  },
  {
    id: 'premium-campaign',
    name: 'Premium Campaign',
    tagline: 'Campaign-level production for launches and ad films.',
    startingPrice: 74999,
    unit: 'per production',
    includes: ['Creative concept and script', 'Full crew and production planning', 'Ad film + cutdowns', 'Campaign photography', 'Priority delivery'],
  },
  {
    id: 'ai-media-monthly',
    name: 'AI Media Monthly',
    tagline: 'AI video, images and voiceover, delivered remotely.',
    startingPrice: 19999,
    unit: 'per month',
    includes: ['12 AI videos / reels', '20 AI campaign images', 'AI voiceover included', 'Monthly content calendar', 'Worldwide remote delivery'],
  },
]

export type BuilderService = {
  id: string
  name: string
  detail: string
  /** Charge in INR per unit. SAMPLE until Sanjay confirms real charges. */
  charge: number
  unit: string
  maxQty: number
}

export const builderServices: BuilderService[] = [
  { id: 'shoot-half-day', name: 'On-ground Shoot — Half Day', detail: 'Camera crew at your location, up to 4 hours', charge: 9999, unit: 'half day', maxQty: 6 },
  { id: 'shoot-full-day', name: 'On-ground Shoot — Full Day', detail: 'Camera crew at your location, up to 8 hours', charge: 17999, unit: 'day', maxQty: 6 },
  { id: 'reels-pack', name: 'Edited Reels Pack', detail: 'Shot, edited and captioned vertical reels', charge: 4999, unit: 'pack of 5 reels', maxQty: 10 },
  { id: 'photo-pack', name: 'Edited Photos Pack', detail: 'Colour-corrected, retouched photographs', charge: 3999, unit: 'pack of 25 photos', maxQty: 10 },
  { id: 'brand-film', name: 'Brand Film', detail: '60–90 second brand film with edit and grade', charge: 24999, unit: 'film', maxQty: 3 },
  { id: 'podcast-episode', name: 'Podcast Episode', detail: 'Multi-camera podcast shoot and edit', charge: 12999, unit: 'episode', maxQty: 8 },
  { id: 'ai-video', name: 'AI Video', detail: 'AI-generated promotional video or ad', charge: 5999, unit: 'video', maxQty: 20 },
  { id: 'ai-images', name: 'AI Campaign Images', detail: 'AI product and campaign visuals', charge: 2999, unit: 'pack of 10 images', maxQty: 10 },
  { id: 'ai-voiceover', name: 'AI Voiceover', detail: 'Voiceover in Hindi, English or regional language', charge: 1499, unit: 'script', maxQty: 20 },
  { id: 'social-month', name: 'Social Media Management', detail: 'Content planning and publishing support', charge: 14999, unit: 'month', maxQty: 12 },
]

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

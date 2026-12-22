/**
 * PACKAGES & CHARGES — edit this file to update prices.
 * Three packages, revised 2026-12-20 per Sanjay: fewer packages,
 * lower rates, clear categories. Keep supabase/functions/_shared/
 * catalog.ts in sync (server recomputes the token from there).
 */
export const PRICES_ARE_SAMPLE = false
export const BOOKING_TOKEN_PERCENT = 25

export function tokenSplit(totalInr: number): { tokenInr: number; balanceInr: number } {
  const tokenInr = Math.round((totalInr * BOOKING_TOKEN_PERCENT) / 100)
  return { tokenInr, balanceInr: Math.max(0, totalInr - tokenInr) }
}

export type PackagePlan = {
  id: string
  name: string
  category: string
  tagline: string
  startingPrice: number
  unit: string
  image: string
  imageAlt: string
  includes: string[]
  popular?: boolean
}

export const packages: PackagePlan[] = [
  {
    id: 'starter-content',
    name: 'Starter',
    category: 'For cafes, salons & small brands',
    tagline: 'Start posting professional content without a big budget.',
    startingPrice: 9999,
    unit: 'per shoot',
    image: '/images/burger.webp',
    imageAlt: 'Burger and fries photographed from above during a cafe food shoot',
    includes: ['Half-day on-ground shoot', '6–8 edited reels', '15 edited photos', 'Basic colour grade', 'Delivery in 4–5 days'],
  },
  {
    id: 'brand-growth',
    name: 'Growth',
    category: 'For growing brands & properties',
    tagline: 'A full content day that covers your month of posting.',
    startingPrice: 19999,
    unit: 'per shoot day',
    image: '/images/restaurant-interior.webp',
    imageAlt: 'Wide interior of a restaurant photographed during a brand shoot',
    includes: ['Full-day on-ground shoot', '12–15 edited reels', '40 edited photos', '1 brand film (60 sec)', 'Delivery in 6–8 days'],
    popular: true,
  },
  {
    id: 'premium-campaign',
    name: 'Premium',
    category: 'For launches & ad campaigns',
    tagline: 'Campaign-level production with concept, crew and film.',
    startingPrice: 39999,
    unit: 'per production',
    image: '/images/event-stage.webp',
    imageAlt: 'Large event stage with lights photographed at night',
    includes: ['Creative concept and script', 'Full crew and production planning', 'Ad film + social cutdowns', 'Campaign photography', 'Priority delivery'],
  },
]

export type BuilderService = {
  id: string
  name: string
  detail: string
  charge: number
  unit: string
  maxQty: number
}

export const builderServices: BuilderService[] = [
  { id: 'shoot-half-day', name: 'On-ground Shoot — Half Day', detail: 'Camera crew at your location, up to 4 hours', charge: 7999, unit: 'half day', maxQty: 6 },
  { id: 'shoot-full-day', name: 'On-ground Shoot — Full Day', detail: 'Camera crew at your location, up to 8 hours', charge: 14999, unit: 'day', maxQty: 6 },
  { id: 'reels-pack', name: 'Edited Reels Pack', detail: 'Shot, edited and captioned vertical reels', charge: 3999, unit: 'pack of 5 reels', maxQty: 10 },
  { id: 'photo-pack', name: 'Edited Photos Pack', detail: 'Colour-corrected, retouched photographs', charge: 2999, unit: 'pack of 25 photos', maxQty: 10 },
  { id: 'brand-film', name: 'Brand Film', detail: '60–90 second brand film with edit and grade', charge: 19999, unit: 'film', maxQty: 3 },
  { id: 'podcast-episode', name: 'Podcast Episode', detail: 'Multi-camera podcast shoot and edit', charge: 9999, unit: 'episode', maxQty: 8 },
  { id: 'ai-video', name: 'AI Video', detail: 'AI-generated promotional video or ad', charge: 4999, unit: 'video', maxQty: 20 },
  { id: 'ai-images', name: 'AI Campaign Images', detail: 'AI product and campaign visuals', charge: 2499, unit: 'pack of 10 images', maxQty: 10 },
  { id: 'ai-voiceover', name: 'AI Voiceover', detail: 'Voiceover in Hindi, English or regional language', charge: 999, unit: 'script', maxQty: 20 },
  { id: 'social-month', name: 'Social Media Management', detail: 'Content planning and publishing support', charge: 11999, unit: 'month', maxQty: 12 },
]

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

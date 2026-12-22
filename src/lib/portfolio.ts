import { supabase } from './supabase'
import { photos } from './photos'

// The 18 work categories Mediazz Hub shoots in (Sanjay's notebook / Drive
// portfolio structure). Categories only — brand names are never shown.
export const PORTFOLIO_CATEGORIES = [
  'Salon',
  'Jewellery',
  'Gym',
  'Sports',
  'Education',
  'Influencers / Creators',
  'Devotional / Astrology',
  'Workshop / Events',
  'Music',
  'Automobiles',
  'Studio Shoots',
  'UGC Videos',
  'Fashion',
  'Podcast',
  'AI Videos',
  'Clothing Brand / Manufacturer',
  'Hospitality',
  'Real Estate',
] as const

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number]

export type PortfolioItem = {
  id: string
  title: string
  category: PortfolioCategory
  mediaType: 'video' | 'image'
  mediaUrl: string
  thumbnailUrl: string | null
  sortOrder: number
  source: 'admin' | 'photo'
}

// Real shoot photographs already on the site, matched to the category they
// actually show. Categories without a matching photo stay empty until
// videos are uploaded from the admin panel.
const photoItems: PortfolioItem[] = [
  { id: 'photo-event-stage', title: 'Event Stage Coverage', category: 'Workshop / Events', mediaType: 'image', mediaUrl: photos.eventStage.src, thumbnailUrl: null, sortOrder: 90, source: 'photo' },
  { id: 'photo-experiential', title: 'Experiential Setup Coverage', category: 'Workshop / Events', mediaType: 'image', mediaUrl: photos.experiential.src, thumbnailUrl: null, sortOrder: 91, source: 'photo' },
  { id: 'photo-food-pizza', title: 'Cafe Food Photography', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.foodPizza.src, thumbnailUrl: null, sortOrder: 90, source: 'photo' },
  { id: 'photo-food-flatlay', title: 'Menu Flat-lay Shoot', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.foodFlatlay.src, thumbnailUrl: null, sortOrder: 91, source: 'photo' },
  { id: 'photo-burger', title: 'Burger & Cafe Styling', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.burger.src, thumbnailUrl: null, sortOrder: 92, source: 'photo' },
  { id: 'photo-pizza-dark', title: 'Food Photography', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.pizzaDark.src, thumbnailUrl: null, sortOrder: 93, source: 'photo' },
  { id: 'photo-cafe-outdoor', title: 'Cafe Outdoor Shoot', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.cafeOutdoor.src, thumbnailUrl: null, sortOrder: 94, source: 'photo' },
  { id: 'photo-cafe-interior', title: 'Cafe Interior Shoot', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.cafeInterior.src, thumbnailUrl: null, sortOrder: 95, source: 'photo' },
  { id: 'photo-stay-living', title: 'Stay Property Shoot', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.stayLiving.src, thumbnailUrl: null, sortOrder: 96, source: 'photo' },
  { id: 'photo-restaurant-interior', title: 'Restaurant Interior Shoot', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.restaurantInterior.src, thumbnailUrl: null, sortOrder: 97, source: 'photo' },
  { id: 'photo-neon-sign', title: 'Restaurant Branding Shoot', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.neonSign.src, thumbnailUrl: null, sortOrder: 98, source: 'photo' },
  { id: 'photo-ginger-tea', title: 'Beverage Product Photography', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.gingerTea.src, thumbnailUrl: null, sortOrder: 99, source: 'photo' },
  { id: 'photo-fashion-red', title: 'Fashion Shoot', category: 'Fashion', mediaType: 'image', mediaUrl: photos.fashionRed.src, thumbnailUrl: null, sortOrder: 90, source: 'photo' },
  { id: 'photo-fashion-profile', title: 'Jewellery Detail Photography', category: 'Jewellery', mediaType: 'image', mediaUrl: photos.fashionProfile.src, thumbnailUrl: null, sortOrder: 90, source: 'photo' },
]

export const fallbackPortfolioItems = photoItems

type PortfolioRow = {
  id: string
  title: string
  category: string
  media_type: string
  media_url: string
  thumbnail_url: string | null
  sort_order: number
}

/** Published admin uploads first, then the built-in real photos as fallback. */
export async function fetchPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('id,title,category,media_type,media_url,thumbnail_url,sort_order')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (error || !data) return photoItems

    const uploaded: PortfolioItem[] = (data as PortfolioRow[])
      .filter((row) => (PORTFOLIO_CATEGORIES as readonly string[]).includes(row.category))
      .map((row) => ({
        id: row.id,
        title: row.title,
        category: row.category as PortfolioCategory,
        mediaType: row.media_type === 'image' ? 'image' : 'video',
        mediaUrl: row.media_url,
        thumbnailUrl: row.thumbnail_url,
        sortOrder: row.sort_order ?? 0,
        source: 'admin' as const,
      }))

    return [...uploaded, ...photoItems]
  } catch {
    return photoItems
  }
}

/** YouTube / Vimeo watch URLs become embed URLs; direct files return null. */
export function embedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/)
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0`
  const vimeo = url.match(/vimeo\.com\/(\d+)/)
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`
  return null
}

export function isDirectVideo(url: string): boolean {
  return /\.(mp4|webm|mov)(\?|$)/i.test(url)
}

import { supabase } from './supabase'
import { photos } from './photos'

// The 21 work categories Mediazz Hub shoots in (Sanjay's notebook / Drive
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
  'Yoga',
  'Behind The Scenes',
  'Actor / Actress',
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

// Hospitality campaign creatives shortlisted by Sanjay (2026-12-23).
// All twelve are Hospitality work; other categories stay empty until
// videos/photos are uploaded from the admin panel.
const photoItems: PortfolioItem[] = [
  { id: 'photo-hummus-platter', title: 'Cafe Food Campaign', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.hummusPlatter.src, thumbnailUrl: null, sortOrder: 90, source: 'photo' },
  { id: 'photo-starter-tray', title: 'Restaurant Starter Campaign', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.starterTray.src, thumbnailUrl: null, sortOrder: 91, source: 'photo' },
  { id: 'photo-cafe-drink', title: 'Cafe Beverage Campaign', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.cafeDrink.src, thumbnailUrl: null, sortOrder: 92, source: 'photo' },
  { id: 'photo-burger-hands', title: 'Burger Campaign Creative', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.burgerHands.src, thumbnailUrl: null, sortOrder: 93, source: 'photo' },
  { id: 'photo-coffee-cup', title: 'Coffee Campaign Creative', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.coffeeCup.src, thumbnailUrl: null, sortOrder: 94, source: 'photo' },
  { id: 'photo-sandwich-plate', title: 'Cafe Sandwich Campaign', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.sandwichPlate.src, thumbnailUrl: null, sortOrder: 95, source: 'photo' },
  { id: 'photo-cafe-interior', title: 'Cafe Interior Campaign', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.cafeInterior.src, thumbnailUrl: null, sortOrder: 96, source: 'photo' },
  { id: 'photo-shake-glass', title: 'Shake Campaign Creative', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.shakeGlass.src, thumbnailUrl: null, sortOrder: 97, source: 'photo' },
  { id: 'photo-chai-moments', title: 'Chai Moments Campaign', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.chaiMoments.src, thumbnailUrl: null, sortOrder: 98, source: 'photo' },
  { id: 'photo-chai-creative', title: 'Chai Campaign Creative', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.chaiCreative.src, thumbnailUrl: null, sortOrder: 99, source: 'photo' },
  { id: 'photo-capsicum-pizza', title: 'Pizza Campaign Creative', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.capsicumPizza.src, thumbnailUrl: null, sortOrder: 100, source: 'photo' },
  { id: 'photo-mocktail-glass', title: 'Mocktail Campaign Creative', category: 'Hospitality', mediaType: 'image', mediaUrl: photos.mocktailGlass.src, thumbnailUrl: null, sortOrder: 101, source: 'photo' },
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

import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Image as ImageIcon, Mic2, Play, Sparkles, Video, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import { Reveal } from '../components/Motion'
import { whatsappLink } from '../lib/lead'
import {
  PORTFOLIO_CATEGORIES,
  embedUrl,
  fallbackPortfolioItems,
  fetchPortfolioItems,
  isDirectVideo,
  type PortfolioCategory,
  type PortfolioItem,
} from '../lib/portfolio'

// Work page: On-Ground Production (17 shoot categories) and AI Production
// (AI Videos category) side by side. Category labels only — no brand or
// client names. Videos/photos uploaded from the admin panel appear here
// under their category; built-in real photos are the fallback.
const GROUND_CATEGORIES = PORTFOLIO_CATEGORIES.filter((c) => c !== 'AI Videos')

const aiServices = [
  { icon: Sparkles, title: 'AI Video', text: 'AI promotional films, product videos, ads and reels.' },
  { icon: ImageIcon, title: 'AI Images', text: 'Campaign visuals, product concepts and creative assets.' },
  { icon: Mic2, title: 'AI Voiceover', text: 'Natural voiceovers and narration for campaigns.' },
]

function MediaThumb({ item }: { item: PortfolioItem }) {
  const embed = item.mediaType === 'video' ? embedUrl(item.mediaUrl) : null
  if (item.mediaType === 'video' && !embed && isDirectVideo(item.mediaUrl)) {
    return (
      <video
        src={item.mediaUrl}
        poster={item.thumbnailUrl ?? undefined}
        preload="metadata"
        muted
        playsInline
        className="h-full w-full object-cover"
        aria-label={item.title}
      />
    )
  }
  if (item.thumbnailUrl || item.mediaType === 'image') {
    return (
      <img
        src={item.thumbnailUrl ?? item.mediaUrl}
        alt={`${item.title} — ${item.category} by Mediazz Hub`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
    )
  }
  return (
    <span className="grid h-full w-full place-items-center bg-[var(--mz-surface-2)] text-[var(--mz-muted)]">
      <Video size={34} aria-hidden="true" />
    </span>
  )
}

function ItemCard({ item, onOpen }: { item: PortfolioItem; onOpen: () => void }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="group">
      <button type="button" onClick={onOpen} aria-label={`View ${item.title}`} className="block w-full text-left">
        <span className="relative block aspect-[1.15] overflow-hidden rounded-2xl bg-[var(--mz-surface-2)]">
          <MediaThumb item={item} />
          <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
            {item.category}
          </span>
          {item.mediaType === 'video' && (
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-14 place-items-center rounded-full bg-black/50 text-white backdrop-blur-sm transition group-hover:scale-110">
                <Play size={22} fill="currentColor" aria-hidden="true" />
              </span>
            </span>
          )}
        </span>
        <span className="mt-3 flex items-start justify-between gap-3">
          <span>
            <span className="block font-display text-lg font-semibold leading-snug">{item.title}</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--mz-muted)]">
              {item.category}{item.mediaType === 'video' ? ' · Video' : ''}
            </span>
          </span>
          <ArrowUpRight size={17} className="mt-1 shrink-0 text-[var(--mz-accent-2)]" aria-hidden="true" />
        </span>
      </button>
    </motion.article>
  )
}

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>(fallbackPortfolioItems)
  const [activeCategory, setActiveCategory] = useState<'All Work' | PortfolioCategory>('All Work')
  const [selected, setSelected] = useState<PortfolioItem | null>(null)

  useEffect(() => {
    let active = true
    fetchPortfolioItems().then((data) => { if (active) setItems(data) })
    return () => { active = false }
  }, [])

  const groundItems = useMemo(() => items.filter((i) => i.category !== 'AI Videos'), [items])
  const aiItems = useMemo(() => items.filter((i) => i.category === 'AI Videos'), [items])
  const visible = activeCategory === 'All Work'
    ? groundItems
    : groundItems.filter((i) => i.category === activeCategory)
  const countFor = (category: PortfolioCategory) => groundItems.filter((i) => i.category === category).length

  const lightboxList = selected?.category === 'AI Videos' ? aiItems : visible
  const selectedIndex = selected ? lightboxList.findIndex((i) => i.id === selected.id) : -1

  useEffect(() => {
    if (!selected) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
      if (event.key === 'ArrowLeft' && lightboxList.length > 1) {
        setSelected(lightboxList[(selectedIndex - 1 + lightboxList.length) % lightboxList.length])
      }
      if (event.key === 'ArrowRight' && lightboxList.length > 1) {
        setSelected(lightboxList[(selectedIndex + 1) % lightboxList.length])
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selected, selectedIndex, lightboxList])

  const selectedEmbed = selected?.mediaType === 'video' ? embedUrl(selected.mediaUrl) : null

  return (
    <>
      <PageMeta
        title="Our Work — Video & Photography Portfolio"
        description="Mediazz Hub work across 21 categories — hospitality, automobiles, fashion, salon, real estate, events and more — on-ground production across India and AI production worldwide."
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': 'https://mediazhub.com/portfolio#webpage',
          url: 'https://mediazhub.com/portfolio',
          name: 'Mediazz Hub Work',
          description: 'On-ground production portfolio across 21 categories and AI production services from Mediazz Hub, Indore.',
          about: { '@id': 'https://mediazhub.com/#organization' },
          publisher: { '@id': 'https://mediazhub.com/#organization' },
          inLanguage: 'en-IN',
        }}
      />

      <PageHero
        eyebrow="Our work · Indore & across India"
        title={<>Two production worlds.<br /><span className="text-[var(--mz-muted)]">One creative partner.</span></>}
        description="On-ground shoots produced by our crew across India, and AI production delivered worldwide — both, clearly, on one page."
      />

      <main>
        <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-14">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            {/* ---------- On-ground Production: 17 shoot categories ---------- */}
            <section id="on-ground-portfolio" className="scroll-mt-28 rounded-3xl border border-[var(--mz-line)] bg-[var(--mz-surface)] p-5 sm:p-7">
              <p className="mz-eyebrow flex items-center gap-2"><Camera size={14} aria-hidden="true" /> Pan India</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">On-Ground Production</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--mz-muted)]">
                Real shoots by our crew, organised by the categories we work in. Pick a category to see its videos and photos.
              </p>

              <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter on-ground work by category">
                {(['All Work', ...GROUND_CATEGORIES] as const).map((category) => {
                  const count = category === 'All Work' ? groundItems.length : countFor(category)
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={activeCategory === category}
                      onClick={() => { setActiveCategory(category); setSelected(null) }}
                      className={`min-h-11 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${activeCategory === category
                        ? 'border-[var(--mz-accent)] bg-[var(--mz-accent)] text-[var(--mz-on-accent)]'
                        : 'border-[var(--mz-line)] text-[var(--mz-muted)] hover:border-[var(--mz-accent)] hover:text-[var(--mz-text)]'}`}
                    >
                      {category}{count > 0 ? ` (${count})` : ''}
                    </button>
                  )
                })}
              </div>

              {visible.length > 0 ? (
                <motion.div layout className="mt-7 grid gap-6 sm:grid-cols-2">
                  {visible.map((item) => (
                    <ItemCard key={item.id} item={item} onOpen={() => setSelected(item)} />
                  ))}
                </motion.div>
              ) : (
                <div className="mt-7 rounded-2xl border border-dashed border-[var(--mz-line)] bg-[var(--mz-surface-2)] px-6 py-14 text-center">
                  <Video size={28} className="mx-auto text-[var(--mz-accent-2)]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-bold">{activeCategory} videos coming soon</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--mz-muted)]">
                    We shoot {activeCategory.toLowerCase()} work regularly and are adding the videos here. Ask us on WhatsApp and we will share relevant work right away.
                  </p>
                  <a href={whatsappLink(`Hi Mediazz Hub, please share your ${activeCategory} work.`)} target="_blank" rel="noreferrer" className="mz-btn mt-6">
                    Ask on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              )}
            </section>

            {/* ---------- AI Production: AI Videos category ---------- */}
            <section id="ai-production-portfolio" className="scroll-mt-28 rounded-3xl border border-[var(--mz-line)] bg-[var(--mz-surface)] p-5 sm:p-7 lg:sticky lg:top-24">
              <p className="mz-eyebrow flex items-center gap-2"><Sparkles size={14} aria-hidden="true" /> Worldwide</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">AI Production</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--mz-muted)]">
                AI-created media for brands worldwide, from concept to final delivery.
              </p>

              {aiItems.length > 0 ? (
                <div className="mt-7 grid gap-6 sm:grid-cols-2">
                  {aiItems.map((item) => (
                    <ItemCard key={item.id} item={item} onOpen={() => setSelected(item)} />
                  ))}
                </div>
              ) : (
                <div className="mt-7 rounded-2xl border border-dashed border-[var(--mz-line)] bg-[var(--mz-surface-2)] px-6 py-14 text-center">
                  <Sparkles size={28} className="mx-auto text-[var(--mz-accent-2)]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-bold">AI Videos coming soon</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--mz-muted)]">
                    We are preparing our AI showcase. Until then, tell us what you want to create and we will share relevant samples on WhatsApp.
                  </p>
                  <a href={whatsappLink('Hi Mediazz Hub, I want to enquire about AI production.')} target="_blank" rel="noreferrer" className="mz-btn mt-6">
                    Ask on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              )}

              <div className="mt-7 grid gap-3">
                {aiServices.map((service) => (
                  <div key={service.title} className="flex gap-4 rounded-2xl border border-[var(--mz-line)] p-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--mz-surface-2)] text-[var(--mz-accent-2)]">
                      <service.icon size={19} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display text-base font-semibold">{service.title}</span>
                      <span className="mt-0.5 block text-sm text-[var(--mz-muted)]">{service.text}</span>
                    </span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="mz-btn-ghost mt-7">
                Send an AI enquiry <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </section>
          </div>
        </section>

        <section className="border-t border-[var(--mz-line)] py-20 text-center">
          <Reveal>
            <p className="mz-eyebrow">Have a story to tell?</p>
            <h2 className="mx-auto mt-4 max-w-3xl px-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Have a story that needs a visual world?
            </h2>
            <Link to="/contact" className="mz-btn mt-8">
              Bring us the brief <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </section>
      </main>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
            role="dialog" aria-modal="true" aria-label={selected.title}
          >
            <button type="button" onClick={() => setSelected(null)} aria-label="Close viewer"
              className="absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full border border-white/30 bg-black/40 text-white">
              <X size={22} />
            </button>
            {lightboxList.length > 1 && (
              <>
                <button type="button" aria-label="Previous item"
                  onClick={(e) => { e.stopPropagation(); setSelected(lightboxList[(selectedIndex - 1 + lightboxList.length) % lightboxList.length]) }}
                  className="absolute left-3 z-10 grid size-11 place-items-center rounded-full border border-white/30 bg-black/50 text-white sm:left-8">
                  <ArrowLeft size={21} />
                </button>
                <button type="button" aria-label="Next item"
                  onClick={(e) => { e.stopPropagation(); setSelected(lightboxList[(selectedIndex + 1) % lightboxList.length]) }}
                  className="absolute right-3 z-10 grid size-11 place-items-center rounded-full border border-white/30 bg-black/50 text-white sm:right-8">
                  <ArrowRight size={21} />
                </button>
              </>
            )}
            <motion.figure
              key={selected.id}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
            >
              {selected.mediaType === 'video' && selectedEmbed ? (
                <span className="block aspect-video max-h-[76vh] w-full overflow-hidden rounded-2xl bg-black">
                  <iframe
                    src={`${selectedEmbed}${selectedEmbed.includes('?') ? '&' : '?'}autoplay=1`}
                    title={selected.title}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </span>
              ) : selected.mediaType === 'video' ? (
                <video src={selected.mediaUrl} poster={selected.thumbnailUrl ?? undefined} controls autoPlay playsInline className="max-h-[76vh] w-full rounded-2xl bg-black object-contain" />
              ) : (
                <img src={selected.mediaUrl} alt={`${selected.title} — ${selected.category} by Mediazz Hub`} className="max-h-[76vh] w-full rounded-2xl object-contain" />
              )}
              <figcaption className="mt-5 flex w-full items-center justify-between gap-4 text-white">
                <span>
                  <span className="block font-display text-xl sm:text-2xl">{selected.title}</span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-white/60">{selected.category}</span>
                </span>
                {lightboxList.length > 1 && (
                  <span className="shrink-0 text-xs text-white/60">{selectedIndex + 1} / {lightboxList.length}</span>
                )}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Image as ImageIcon, Mic2, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import { Reveal } from '../components/Motion'
import { photos } from '../lib/photos'
import { whatsappLink } from '../lib/lead'

// On-ground portfolio: real Mediazz Hub shoot photographs, matched to the
// correct category. Category labels only — no client or person names.
const CATEGORIES = [
  'All Shoot Work',
  'Events & Live Coverage',
  'Food & Lifestyle',
  'Commercial & Advertising',
  'Product Photography',
] as const

type Category = (typeof CATEGORIES)[number]

const groundWork: { id: string; title: string; category: Exclude<Category, 'All Shoot Work'>; image: string; alt: string }[] = [
  { id: 'event-stage', title: 'Event Stage Coverage', category: 'Events & Live Coverage', image: photos.eventStage.src, alt: photos.eventStage.alt },
  { id: 'experiential', title: 'Experiential Setup Coverage', category: 'Events & Live Coverage', image: photos.experiential.src, alt: photos.experiential.alt },
  { id: 'food-pizza', title: 'Cafe Food Photography', category: 'Food & Lifestyle', image: photos.foodPizza.src, alt: photos.foodPizza.alt },
  { id: 'food-flatlay', title: 'Menu Flat-lay Shoot', category: 'Food & Lifestyle', image: photos.foodFlatlay.src, alt: photos.foodFlatlay.alt },
  { id: 'burger', title: 'Burger & Cafe Styling', category: 'Food & Lifestyle', image: photos.burger.src, alt: photos.burger.alt },
  { id: 'pizza-dark', title: 'Food Photography', category: 'Food & Lifestyle', image: photos.pizzaDark.src, alt: photos.pizzaDark.alt },
  { id: 'cafe-outdoor', title: 'Cafe Outdoor Shoot', category: 'Commercial & Advertising', image: photos.cafeOutdoor.src, alt: photos.cafeOutdoor.alt },
  { id: 'cafe-interior', title: 'Cafe Interior Shoot', category: 'Commercial & Advertising', image: photos.cafeInterior.src, alt: photos.cafeInterior.alt },
  { id: 'stay-living', title: 'Stay Property Shoot', category: 'Commercial & Advertising', image: photos.stayLiving.src, alt: photos.stayLiving.alt },
  { id: 'restaurant-interior', title: 'Restaurant Interior Shoot', category: 'Commercial & Advertising', image: photos.restaurantInterior.src, alt: photos.restaurantInterior.alt },
  { id: 'fashion-red', title: 'Fashion Shoot', category: 'Commercial & Advertising', image: photos.fashionRed.src, alt: photos.fashionRed.alt },
  { id: 'neon-sign', title: 'Restaurant Branding Shoot', category: 'Commercial & Advertising', image: photos.neonSign.src, alt: photos.neonSign.alt },
  { id: 'ginger-tea', title: 'Beverage Product Photography', category: 'Product Photography', image: photos.gingerTea.src, alt: photos.gingerTea.alt },
  { id: 'fashion-profile', title: 'Jewellery Detail Photography', category: 'Product Photography', image: photos.fashionProfile.src, alt: photos.fashionProfile.alt },
]

const aiServices = [
  { icon: Sparkles, title: 'AI Video', text: 'AI promotional films, product videos, ads and reels.' },
  { icon: ImageIcon, title: 'AI Images', text: 'Campaign visuals, product concepts and creative assets.' },
  { icon: Mic2, title: 'AI Voiceover', text: 'Natural voiceovers and narration for campaigns.' },
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('All Shoot Work')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const visible = activeCategory === 'All Shoot Work'
    ? groundWork
    : groundWork.filter((item) => item.category === activeCategory)
  const selected = selectedIndex !== null ? visible[selectedIndex] : null

  useEffect(() => {
    if (selectedIndex === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (event.key === 'ArrowLeft') setSelectedIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length))
      if (event.key === 'ArrowRight') setSelectedIndex((i) => (i === null ? i : (i + 1) % visible.length))
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [selectedIndex, visible.length])

  return (
    <>
      <PageMeta
        title="Our Work"
        description="Mediazz Hub work, side by side: on-ground production portfolio across India and AI production services — AI video, AI images and AI voiceover."
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': 'https://mediazhub.com/portfolio#webpage',
          url: 'https://mediazhub.com/portfolio',
          name: 'Mediazz Hub Work',
          description: 'On-ground production portfolio and AI production services from Mediazz Hub, Indore.',
          about: { '@id': 'https://mediazhub.com/#organization' },
          publisher: { '@id': 'https://mediazhub.com/#organization' },
          inLanguage: 'en-IN',
        }}
      />

      <PageHero
        eyebrow="Our work"
        title={<>Two production worlds.<br /><span className="text-[var(--mz-muted)]">One creative partner.</span></>}
        description="On-ground shoots produced by our crew across India, and AI production delivered worldwide — both, clearly, on one page."
      />

      <main>
        <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-14">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            {/* ---------- On-ground Production (full real portfolio) ---------- */}
            <section id="on-ground-portfolio" className="scroll-mt-28 rounded-3xl border border-[var(--mz-line)] bg-[var(--mz-surface)] p-5 sm:p-7">
              <p className="mz-eyebrow flex items-center gap-2"><Camera size={14} aria-hidden="true" /> Pan India</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">On-Ground Production</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--mz-muted)]">
                Real shoots by our crew — events, food, commercial campaigns and product photography, organised by category.
              </p>

              <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter on-ground work by category">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={activeCategory === category}
                    onClick={() => { setActiveCategory(category); setSelectedIndex(null) }}
                    className={`min-h-11 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${activeCategory === category
                      ? 'border-[var(--mz-accent)] bg-[var(--mz-accent)] text-[var(--mz-on-accent)]'
                      : 'border-[var(--mz-line)] text-[var(--mz-muted)] hover:border-[var(--mz-accent)] hover:text-[var(--mz-text)]'}`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <motion.div layout className="mt-7 grid gap-6 sm:grid-cols-2">
                {visible.map((item, index) => (
                  <motion.article layout key={item.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: index * 0.03 }} className="group">
                    <button type="button" onClick={() => setSelectedIndex(index)} aria-label={`View ${item.title}`} className="block w-full text-left">
                      <span className="relative block aspect-[1.15] overflow-hidden rounded-2xl bg-[var(--mz-surface-2)]">
                        <img src={item.image} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                        <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                          {item.category}
                        </span>
                      </span>
                      <span className="mt-3 flex items-start justify-between gap-3">
                        <span>
                          <span className="block font-display text-lg font-semibold leading-snug">{item.title}</span>
                          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--mz-muted)]">{item.category}</span>
                        </span>
                        <ArrowUpRight size={17} className="mt-1 shrink-0 text-[var(--mz-accent-2)]" aria-hidden="true" />
                      </span>
                    </button>
                  </motion.article>
                ))}
              </motion.div>
              {visible.length === 0 && <p className="py-10 text-sm text-[var(--mz-muted)]">No work in this category yet.</p>}
            </section>

            {/* ---------- AI Production (blank until AI work is added) ---------- */}
            <section id="ai-production-portfolio" className="scroll-mt-28 rounded-3xl border border-[var(--mz-line)] bg-[var(--mz-surface)] p-5 sm:p-7 lg:sticky lg:top-24">
              <p className="mz-eyebrow flex items-center gap-2"><Sparkles size={14} aria-hidden="true" /> Worldwide</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">AI Production</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--mz-muted)]">
                AI-created media for brands worldwide, from concept to final delivery.
              </p>

              <div className="mt-7 rounded-2xl border border-dashed border-[var(--mz-line)] bg-[var(--mz-surface-2)] px-6 py-14 text-center">
                <Sparkles size={28} className="mx-auto text-[var(--mz-accent-2)]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-bold">AI production portfolio coming soon</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--mz-muted)]">
                  We are preparing our AI showcase. Until then, tell us what you want to create and we will share relevant samples on WhatsApp.
                </p>
                <a href={whatsappLink('Hi Mediazz Hub, I want to enquire about AI production.')} target="_blank" rel="noreferrer" className="mz-btn mt-6">
                  Ask on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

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
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
            role="dialog" aria-modal="true" aria-label={selected.title}
          >
            <button type="button" onClick={() => setSelectedIndex(null)} aria-label="Close image viewer"
              className="absolute right-5 top-5 z-10 grid size-11 place-items-center rounded-full border border-white/30 bg-black/40 text-white">
              <X size={22} />
            </button>
            <button type="button" aria-label="Previous image"
              onClick={(e) => { e.stopPropagation(); setSelectedIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length)) }}
              className="absolute left-3 z-10 grid size-11 place-items-center rounded-full border border-white/30 bg-black/50 text-white sm:left-8">
              <ArrowLeft size={21} />
            </button>
            <motion.figure
              key={selected.id}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-5xl flex-col items-center"
            >
              <img src={selected.image} alt={selected.alt} className="max-h-[76vh] w-full rounded-2xl object-contain" />
              <figcaption className="mt-5 flex w-full items-center justify-between gap-4 text-white">
                <span>
                  <span className="block font-display text-xl sm:text-2xl">{selected.title}</span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.18em] text-white/60">{selected.category}</span>
                </span>
                <span className="shrink-0 text-xs text-white/60">{selectedIndex! + 1} / {visible.length}</span>
              </figcaption>
            </motion.figure>
            <button type="button" aria-label="Next image"
              onClick={(e) => { e.stopPropagation(); setSelectedIndex((i) => (i === null ? i : (i + 1) % visible.length)) }}
              className="absolute right-3 z-10 grid size-11 place-items-center rounded-full border border-white/30 bg-black/50 text-white sm:right-8">
              <ArrowRight size={21} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

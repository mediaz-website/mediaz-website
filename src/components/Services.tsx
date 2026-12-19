import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bot, MessageCircle, Camera, Clapperboard, Code2, Film, Image, Lightbulb, Megaphone, Mic2, Search, Share2, Video, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceWhatsappLink } from '../lib/lead'

type Capability = { title: string; description: string; icon: LucideIcon; mode: 'AI Media' | 'On-ground' }

const capabilities: Capability[] = [
  { title: 'AI Video Production', description: 'AI-powered brand films, product videos, ads, explainers and reels.', icon: Clapperboard, mode: 'AI Media' },
  { title: 'AI Voiceover & Audio', description: 'Voiceovers, narration and multilingual audio for digital content.', icon: Mic2, mode: 'AI Media' },
  { title: 'AI Image & Creative Production', description: 'Campaign visuals, product concepts and scroll-stopping creative assets.', icon: Image, mode: 'AI Media' },
  { title: 'AI Automation & Workflows', description: 'Smart systems that simplify content, approvals and repetitive work.', icon: Workflow, mode: 'AI Media' },
  { title: 'Social Media & Profile Management', description: 'Content planning, publishing workflows and profile management.', icon: Share2, mode: 'AI Media' },
  { title: 'Website Development', description: 'Business websites and landing pages built around your goals.', icon: Code2, mode: 'AI Media' },
  { title: 'SEO & AEO', description: 'Improve brand discovery across search engines and AI answers.', icon: Search, mode: 'AI Media' },
  { title: 'AI Tools & Integrations', description: 'Connected AI tools and assistants for smarter business workflows.', icon: Bot, mode: 'AI Media' },
  { title: 'Commercial & Advertising Shoots', description: 'Campaign films, brand commercials and promotional productions.', icon: Megaphone, mode: 'On-ground' },
  { title: 'Product & Brand Photography', description: 'Studio and location photography for products, catalogues and brands.', icon: Camera, mode: 'On-ground' },
  { title: 'Reels & Video Production', description: 'On-location reels, social videos, interviews and brand stories.', icon: Video, mode: 'On-ground' },
  { title: 'Podcast & Interview Production', description: 'Podcast shoots, founder conversations and multi-camera interviews.', icon: Mic2, mode: 'On-ground' },
  { title: 'Events & Live Coverage', description: 'Event films, highlights and live coverage across India.', icon: Film, mode: 'On-ground' },
  { title: 'Short Films & Documentaries', description: 'Documentaries, short films and purpose-led visual storytelling.', icon: Lightbulb, mode: 'On-ground' },
]

const tabs = ['All', 'AI Media', 'On-ground'] as const

export default function Services() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('All')
  const visible = capabilities.filter((item) => tab === 'All' || item.mode === tab)
  return (
    <section id="services" className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mz-eyebrow">What we do · 14 capabilities</p>
            <h2 className="mt-5 max-w-2xl font-display text-5xl font-bold tracking-tight sm:text-6xl">
              AI speed. <span className="text-[var(--mz-accent)]">Real-world craft.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-8 text-[var(--mz-muted)]">
              AI media worldwide, on-ground production across India. Jo format chahiye, ek hi team concept se delivery tak sambhalti hai.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service filter">
            {tabs.map((item) => (
              <button key={item} type="button" role="tab" aria-selected={tab === item} onClick={() => setTab(item)}
                className={`min-h-11 rounded-full border px-5 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${tab === item ? 'border-transparent bg-[var(--mz-accent)] text-[var(--mz-on-accent)]' : 'border-[var(--mz-line)] text-[var(--mz-muted)] hover:border-[var(--mz-accent-2)]'}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <motion.ul layout className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item, index) => (
              <motion.li key={item.title} layout initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .97 }} transition={{ duration: .35, delay: index * .03 }}>
                <article className="mz-card group flex h-full flex-col p-7">
                  <span className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--mz-accent)_14%,transparent)] text-[var(--mz-accent)]">
                      <item.icon size={22} aria-hidden="true" />
                    </span>
                    <span className="mz-chip">{item.mode}</span>
                  </span>
                  <span className="mt-7 font-display text-2xl font-semibold tracking-tight">{item.title}</span>
                  <span className="mt-3 flex-1 text-sm leading-7 text-[var(--mz-muted)]">{item.description}</span>
                  <span className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--mz-line)] pt-5">
                    <a href={serviceWhatsappLink(item.title)} target="_blank" rel="noreferrer"
                      aria-label={`${item.title} ke baare me WhatsApp enquiry karo`}
                      className="inline-flex min-h-11 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--mz-accent)] hover:text-[var(--mz-accent-2)]">
                      <MessageCircle size={15} aria-hidden="true" /> Enquiry karo
                    </a>
                    <Link to="/services" className="inline-flex min-h-11 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--mz-accent-2)]">
                      Details <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </span>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}

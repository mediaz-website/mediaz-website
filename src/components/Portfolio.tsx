import { ArrowUpRight, Clapperboard, MessageCircle, ImagePlus, Mic2, ShoppingBag, Sparkles, Video } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from './Motion'
import { serviceWhatsappLink } from '../lib/lead'

const formats = [
  { icon: Clapperboard, title: 'Commercial & Ad Films', text: 'Brand films and campaign creatives — concept, shoot and final cut.', tag: 'On-ground' },
  { icon: ShoppingBag, title: 'Product Stories', text: 'Catalogue, e-commerce and launch visuals that make every detail stand out.', tag: 'Photo + Video' },
  { icon: Video, title: 'Reels & Social', text: 'Vertical-first series designed to stop the scroll.', tag: 'Short-form' },
  { icon: Sparkles, title: 'AI Media', text: 'AI video, images and voiceover for brands around the world.', tag: 'AI · Worldwide' },
  { icon: Mic2, title: 'Podcasts & Interviews', text: 'Multi-camera conversations, clean audio and a polished edit.', tag: 'Studio' },
  { icon: ImagePlus, title: 'Your project here', text: 'Our real-work gallery is coming soon. Until then, start your project here.', tag: 'Next slot' },
]

export default function Portfolio() {
  return (
    <section id="work" className="relative px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mz-eyebrow">Selected formats</p>
            <h2 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl">
              Our work speaks for itself. <span className="text-[var(--mz-accent)]">Real photos coming soon.</span>
            </h2>
          </div>
          <p className="max-w-md leading-8 text-[var(--mz-muted)]">
            We never present demo photos as our own work. Our real project gallery is in preparation —
            until then, explore the formats behind our 500+ delivered projects.
          </p>
        </div>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {formats.map((format, index) => (
            <li key={format.title}>
              <Reveal delay={index * 0.05}>
                <article
                  className="mz-abstract group relative flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-3xl border border-[var(--mz-line)] p-7">
                  <span className="relative z-10 flex items-start justify-between">
                    <format.icon size={30} className="text-[var(--mz-accent-2)]" aria-hidden="true" />
                    <span className="mz-chip bg-[color-mix(in_srgb,var(--mz-bg)_55%,transparent)]">{format.tag}</span>
                  </span>
                  <span className="relative z-10 mt-16">
                    <span className="flex items-center gap-2 font-display text-3xl font-semibold tracking-tight">
                      {format.title}
                      <ArrowUpRight size={22} className="text-[var(--mz-accent)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                    <span className="mt-3 block max-w-sm text-sm leading-7 text-[var(--mz-muted)]">{format.text}</span>
                    <span className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                      <a href={serviceWhatsappLink(format.title)} target="_blank" rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--mz-accent)] hover:text-[var(--mz-accent-2)]">
                        <MessageCircle size={15} aria-hidden="true" /> Want work like this? Talk to us
                      </a>
                      <Link to="/portfolio" className="inline-flex min-h-11 items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--mz-accent-2)]">
                        Portfolio <ArrowUpRight size={15} />
                      </Link>
                    </span>
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

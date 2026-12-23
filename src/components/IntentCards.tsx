import { ArrowUpRight, Camera, Images, MessageCircle, Package, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../lib/lead'
import { photos } from '../lib/photos'

type Intent = {
  title: string
  text: string
  icon: LucideIcon
  to?: string
  href?: string
  image?: string
  imageAlt?: string
}

const intents: Intent[] = [
  { title: 'Book a Shoot', text: 'On-ground production across India', icon: Camera, to: '/book-a-shoot', image: photos.cafeInterior.src, imageAlt: photos.cafeInterior.alt },
  { title: 'AI Media Services', text: 'AI video, voice, images and automation', icon: Sparkles, to: '/services/ai-media-production' },
  { title: 'See Our Work', text: 'Portfolio, organised by category', icon: Images, to: '/portfolio', image: photos.capsicumPizza.src, imageAlt: photos.capsicumPizza.alt },
  { title: 'View Packages', text: 'Plans, charges and a custom builder', icon: Package, to: '/packages', image: photos.burgerHands.src, imageAlt: photos.burgerHands.alt },
  { title: 'Chat on WhatsApp', text: 'Direct chat — the fastest reply', icon: MessageCircle, href: whatsappLink() },
]

export default function IntentCards() {
  return (
    <div className="mt-10 sm:mt-12" data-mz-dashboard>
      <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">What do you need today?</h2>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {intents.map((item, index) => {
          const card = (
            <>
              {item.image && <img src={item.image} alt={item.imageAlt ?? ''} loading="lazy" decoding="async" width={1200} height={675} className="-mx-4 -mt-4 mb-4 aspect-[16/9] w-[calc(100%+2rem)] max-w-none object-cover sm:-mx-5 sm:-mt-5 sm:w-[calc(100%+2.5rem)]" />}
              <span className="flex items-start justify-between gap-2">
                <span className="grid size-11 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--mz-accent)_14%,transparent)] text-[var(--mz-accent)]">
                  <item.icon size={20} aria-hidden="true" />
                </span>
                <ArrowUpRight size={16} className="text-[var(--mz-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
              <span className="mt-4 block font-display text-base font-bold leading-snug tracking-tight sm:text-lg">{item.title}</span>
              <span className="mt-1.5 block text-[13px] leading-5 text-[var(--mz-muted)]">{item.text}</span>
            </>
          )
          const className = `mz-card group block h-full overflow-hidden p-4 text-left sm:p-5 ${index === intents.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`
          return (
            <li key={item.title}>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noreferrer" className={className}>{card}</a>
              ) : (
                <Link to={item.to ?? '/'} className={className}>{card}</Link>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whatsappLink } from '../lib/lead'
import { Reveal } from './Motion'

/**
 * Services creative band — sits below the home dashboard hero.
 * The approved Mediazz Hub services poster on one side, a short
 * heading and lead CTAs on the other.
 */
export default function ServicesCreative() {
  return (
    <section aria-label="Mediazz Hub services" className="relative px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <img
            src="/images/mediazz-services-creative.webp"
            alt="Mediazz Hub services poster — ad films, brand videos, product photography, social media reels, AI video production and podcast production in Indore. Book your shoot today on WhatsApp +91 83580 63254."
            width={1080}
            height={1080}
            loading="lazy"
            decoding="async"
            className="mx-auto w-full max-w-[560px] rounded-[2rem] border border-[var(--mz-line)] shadow-[var(--mz-shadow)]"
          />
        </Reveal>
        <Reveal>
          <div className="max-w-xl">
            <p className="mz-eyebrow">Our services · Indore &amp; across India</p>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Everything your brand needs,{' '}
              <span className="text-[var(--mz-accent)]">under one roof.</span>
            </h2>
            <p className="mt-5 leading-8 text-[var(--mz-muted)]">
              Ad films, brand videos, product photography, social media reels,
              AI video production and podcast production — planned, shot and
              delivered by one team, on-ground at your location or online
              anywhere in the world.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink('Hi Mediazz Hub, I would like to book a shoot.')}
                target="_blank"
                rel="noreferrer"
                className="mz-btn justify-center"
              >
                <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
              </a>
              <Link to="/book-a-shoot" className="mz-btn-ghost justify-center">
                Book a shoot <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

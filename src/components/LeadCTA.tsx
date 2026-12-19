import { ArrowUpRight, MessageCircle, Phone, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CALL_LINK, whatsappLink } from '../lib/lead'
import { Reveal } from './Motion'

/**
 * Lead band — mid-page aur footer se pehle repeat hota hai.
 * Clean-light premium feel: warm surface, badi typography, ek primary
 * WhatsApp CTA + form ka secondary route. Koi fake guarantee/rating nahi.
 */
export default function LeadBand({ final = false }: { final?: boolean }) {
  return (
    <section aria-label="Project enquiry" className="relative px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
      <div className="mz-abstract mx-auto max-w-[1440px] rounded-[2rem] border border-[var(--mz-line)] px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
        <Reveal>
          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mz-eyebrow">{final ? 'Final step · Baat shuru karo' : 'Project hai? · Baat shuru karo'}</p>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Idea rough hai? <span className="text-[var(--mz-accent)]">Wahi se shuru karte hain.</span>
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-[var(--mz-muted)]">
                AI media worldwide, on-ground shoots across India. Apna goal batao —
                hum format, plan aur next step saaf karke denge. 500+ projects, Est. 2023, Indore based.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mz-btn justify-center">
                <MessageCircle size={17} aria-hidden="true" /> WhatsApp par baat karo
              </a>
              <Link to="/contact" className="mz-btn-ghost justify-center">
                Enquiry form bharo <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/**
 * Mobile sticky bottom action bar — WhatsApp / Call / Enquiry.
 * Desktop par header CTA hi kaafi hai, isliye ye sirf chhoti screen par hai
 * (floating button ke saath duplicate nahi hota). Safe-area padding ke saath.
 */
export function MobileLeadBar() {
  return (
    <nav aria-label="Quick enquiry" data-mz-mobile-lead-bar
      className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-3 gap-2 rounded-3xl border border-[var(--mz-line)] bg-[color-mix(in_srgb,var(--mz-surface)_92%,transparent)] p-2 shadow-[var(--mz-shadow)] backdrop-blur-xl lg:hidden"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
      <a href={whatsappLink()} target="_blank" rel="noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[var(--mz-accent)] px-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--mz-on-accent)]">
        <MessageCircle size={16} aria-hidden="true" /> WhatsApp
      </a>
      <a href={CALL_LINK}
        className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[var(--mz-line)] px-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--mz-text)]">
        <Phone size={16} aria-hidden="true" /> Call
      </a>
      <Link to="/contact"
        className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[var(--mz-line)] px-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--mz-text)]">
        <Send size={16} aria-hidden="true" /> Enquiry
      </Link>
    </nav>
  )
}

import { ArrowUpRight, MessageCircle, Phone, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CALL_LINK, whatsappLink } from '../lib/lead'
import { Reveal } from './Motion'

/**
 * Lead band — repeated mid-page and before the footer.
 * Clean-light premium feel: warm surface, large typography, one primary
 * WhatsApp CTA plus a form route. No fake guarantees or ratings.
 */
export default function LeadBand({ final = false }: { final?: boolean }) {
  return (
    <section aria-label="Project enquiry" className="relative px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
      <div className="mz-abstract mx-auto max-w-[1440px] rounded-[2rem] border border-[var(--mz-line)] px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
        <Reveal>
          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mz-eyebrow">{final ? 'Final step · Start the conversation' : 'Have a project? · Start the conversation'}</p>
              <h2 className="mt-5 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Have a rough idea? <span className="text-[var(--mz-accent)]">That is exactly where we start.</span>
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-[var(--mz-muted)]">
                AI media worldwide and on-ground shoots across India. Tell us your goal —
                we will clarify the format, plan and next step. 500+ projects since 2023, based in Indore.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mz-btn justify-center">
                <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
              </a>
              <Link to="/contact" className="mz-btn-ghost justify-center">
                Send an enquiry <ArrowUpRight size={16} aria-hidden="true" />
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
 * The header CTA covers desktop, so this bar is small-screen only
 * (no duplicate floating button). Includes safe-area padding.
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

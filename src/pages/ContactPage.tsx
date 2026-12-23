import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import { supabase } from '../lib/supabase'
import { CALL_LINK, WHATSAPP_DISPLAY, whatsappLink } from '../lib/lead'
import { photos } from '../lib/photos'

/** Existing enquiry categories already used across the site. */
const topics = [
  'Commercial Shoot', 'Product Photography & Videography', 'Brand Shoot',
  'Reels Production', 'Corporate Video Production', 'Advertising Shoot',
  'Professional Photography', 'Podcast & Interview Production',
  'Event & Music Production', 'AI Video Production', 'AI Voiceover & Audio',
  'AI Image & Creative Production', 'Social Media & Profile Management',
  'Website Development', 'SEO & AEO', 'Something else',
]
const shootOptions = [
  'Reels & social content', 'Product shoot', 'Brand / campaign shoot',
  'Photography only', 'Podcast / interview', 'Event coverage', 'Not sure yet',
]

type Status = 'idle' | 'sending' | 'success' | 'error'

/**
 * Minimal enquiry form ONLY — separate from package booking.
 * Name, WhatsApp number, email, enquiry topic; shoot option optional.
 */
export default function ContactPage() {
  const requested = new URLSearchParams(window.location.search).get('service') ?? ''
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const whatsapp = String(data.get('whatsapp') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const topic = String(data.get('topic') ?? '')
    const shoot = String(data.get('shoot') ?? '')
    if (name.length < 2) return setError('Please enter your name.'), setStatus('error')
    if (whatsapp.replace(/\D/g, '').length < 10) return setError('Please enter a valid WhatsApp number.'), setStatus('error')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid email address.'), setStatus('error')
    if (!topic) return setError('Please choose what you want to enquire about.'), setStatus('error')
    setStatus('sending'); setError('')
    try {
      const { error: insertError } = await supabase.from('enquiries').insert({
        full_name: name, email, whatsapp,
        service_required: topic,
        project_description: shoot ? `Enquiry topic: ${topic}. Interested in: ${shoot}.` : `Enquiry topic: ${topic}.`,
      })
      if (insertError) { setStatus('error'); setError(insertError.message); return }
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  const label = 'block text-sm font-semibold'
  return (
    <>
      <PageMeta title="Contact Us in Indore" description="Send a short enquiry to Mediazz Hub, Indore — name, WhatsApp number, email and your topic. Our team will get back to you." />
      <PageHero eyebrow="Enquiry · We reply fast"
        title={<>Have a project<br /><span className="text-[var(--mz-accent)]">in mind?</span></>}
        description="Send this short enquiry and our team will get back to you on WhatsApp and email. Ready to book a date instead? Choose a package and pay only the booking token." />
      <main className="px-5 pb-24 sm:px-8 lg:px-14" data-mz-enquiry>
        <div className="mx-auto grid max-w-[1440px] items-start gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <section className="mz-card p-7 sm:p-10" aria-labelledby="enquiry-heading">
            <h2 id="enquiry-heading" className="font-display text-3xl font-bold tracking-tight">Short enquiry form</h2>
            {status === 'success' ? (
              <div className="mt-8">
                <CheckCircle2 size={40} className="text-[var(--mz-accent)]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-bold">Thank you — enquiry received.</h3>
                <p className="mt-2 leading-7 text-[var(--mz-muted)]">Our team will contact you on WhatsApp and email shortly.</p>
                <button type="button" onClick={() => setStatus('idle')} className="mz-btn-ghost mt-6">Send another enquiry</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 grid gap-4 sm:grid-cols-2" noValidate>
                <label className={label}>Your name
                  <input name="name" className="mz-input mt-1.5" placeholder="Full name" autoComplete="name" required />
                </label>
                <label className={label}>WhatsApp number
                  <input name="whatsapp" className="mz-input mt-1.5" placeholder="+91 ..." inputMode="tel" autoComplete="tel" required />
                </label>
                <label className={`${label} sm:col-span-2`}>Email ID
                  <input name="email" type="email" className="mz-input mt-1.5" placeholder="you@example.com" autoComplete="email" required />
                </label>
                <label className={`${label} sm:col-span-2`}>What do you want to enquire about?
                  <select name="topic" className="mz-input mt-1.5" defaultValue={topics.includes(requested) ? requested : ''} required>
                    <option value="" disabled>Choose a category</option>
                    {topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
                  </select>
                </label>
                <label className={`${label} sm:col-span-2`}>Shoot / service you are interested in <span className="font-normal text-[var(--mz-muted)]">(optional)</span>
                  <select name="shoot" className="mz-input mt-1.5" defaultValue="">
                    <option value="">No preference</option>
                    {shootOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
                {status === 'error' && <p className="rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-bg)] px-4 py-3 text-sm font-semibold sm:col-span-2" role="alert">{error}</p>}
                <button type="submit" disabled={status === 'sending'} className="mz-btn justify-center disabled:opacity-60 sm:col-span-2">
                  {status === 'sending' ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</> : <>Send enquiry <ArrowUpRight size={16} aria-hidden="true" /></>}
                </button>
              </form>
            )}
          </section>

          <aside className="space-y-4">
            <img src={photos.cafeDrink.src} alt={photos.cafeDrink.alt} loading="lazy" className="aspect-[16/10] w-full rounded-3xl border border-[var(--mz-line)] object-cover" />
            <div className="mz-card p-7">
              <h2 className="font-display text-2xl font-bold tracking-tight">Prefer to talk first?</h2>
              <div className="mt-5 space-y-3 text-sm leading-6">
                <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-3 font-semibold"><MessageCircle size={18} className="text-[var(--mz-accent)]" aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY}</a>
                <a href={CALL_LINK} className="flex items-center gap-3 font-semibold"><Phone size={18} className="text-[var(--mz-accent)]" aria-hidden="true" /> Call {WHATSAPP_DISPLAY}</a>
                <a href="mailto:mediazzhub@gmail.com" className="flex items-center gap-3 font-semibold"><Mail size={18} className="text-[var(--mz-accent)]" aria-hidden="true" /> mediazzhub@gmail.com</a>
                <p className="flex items-center gap-3 text-[var(--mz-muted)]"><MapPin size={18} className="text-[var(--mz-accent)]" aria-hidden="true" /> Indore, Madhya Pradesh · Shoots across India</p>
              </div>
              <p className="mt-6 border-t border-[var(--mz-line)] pt-5 text-sm leading-7 text-[var(--mz-muted)]">
                Already decided? <Link to="/packages" className="font-semibold text-[var(--mz-accent)] underline underline-offset-4">Book a package</Link> and lock your date with the token payment.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}

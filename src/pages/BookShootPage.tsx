import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, CalendarDays, Camera, Check, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import ServicesSlideshow from '../components/ServicesSlideshow'
import { whatsappLink } from '../lib/lead'

const shootTypes = [
  'Commercial / Ad Film',
  'Product Shoot',
  'Brand Shoot',
  'Reels & Social Content',
  'Podcast / Interview',
  'Event Coverage',
  'Photography',
  'Other / Not sure yet',
]

export default function BookShootPage() {
  const [shootType, setShootType] = useState(shootTypes[0])
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [date, setDate] = useState('')
  const [details, setDetails] = useState('')

  const message = useMemo(() => {
    const lines = [
      'Hi Mediazz Hub, I would like to book a shoot.',
      `Shoot type: ${shootType}`,
      name && `Name: ${name}`,
      city && `City / location: ${city}`,
      date && `Preferred date: ${date}`,
      details && `Details: ${details}`,
    ].filter(Boolean)
    return lines.join('\n')
  }, [shootType, name, city, date, details])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  const inputClass =
    'w-full rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-surface)] px-4 py-3.5 text-base text-[var(--mz-text)] outline-none transition-colors placeholder:text-[var(--mz-muted)] focus:border-[var(--mz-accent)]'

  return (
    <>
      <PageMeta
        title="Book a Shoot"
        description="Book a professional shoot with Mediazz Hub: commercial films, product and brand shoots, reels, podcasts and event coverage across India. Send your details on WhatsApp."
      />
      <PageHero
        eyebrow="Book a Shoot · Across India"
        title={<>Tell us what<br /><span className="text-[var(--mz-accent)]">we are shooting.</span></>}
        description="Choose your shoot type, add a few details, and send it to us on WhatsApp. We will reply with the plan, availability and next step."
      />
      <main className="px-5 pb-24 sm:px-8 lg:px-14">
        <form onSubmit={handleSubmit} className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16" data-mz-book-shoot>
          <div>
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
              <Camera size={22} className="text-[var(--mz-accent)]" aria-hidden="true" /> 1. Choose your shoot type
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Shoot type">
              {shootTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  role="radio"
                  aria-checked={shootType === type}
                  onClick={() => setShootType(type)}
                  className={`flex min-h-14 items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    shootType === type
                      ? 'border-transparent bg-[var(--mz-accent)] text-[var(--mz-on-accent)]'
                      : 'border-[var(--mz-line)] bg-[var(--mz-surface)] text-[var(--mz-text)] hover:border-[var(--mz-accent)]'
                  }`}
                >
                  {type}
                  {shootType === type && <Check size={16} aria-hidden="true" />}
                </button>
              ))}
            </div>
            <p className="mt-6 text-sm leading-7 text-[var(--mz-muted)]">
              Prefer to see plans first?{' '}
              <Link to="/packages" className="font-semibold text-[var(--mz-accent)] underline underline-offset-4">
                View packages and build your own
              </Link>
              .
            </p>
          </div>
          <div>
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight">
              <CalendarDays size={22} className="text-[var(--mz-accent)]" aria-hidden="true" /> 2. Add your details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-[var(--mz-muted)]">Your name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className={inputClass} autoComplete="name" />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--mz-muted)]">
                  <MapPin size={13} aria-hidden="true" /> City / location
                </span>
                <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Indore" className={inputClass} />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-[var(--mz-muted)]">Preferred date (optional)</span>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.14em] text-[var(--mz-muted)]">Tell us about the shoot</span>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={4}
                  placeholder="Brand, location, duration, deliverables — anything you already know."
                  className={`${inputClass} resize-none`}
                />
              </label>
            </div>
            <button type="submit" className="mz-btn mt-6 w-full justify-center sm:w-auto">
              <MessageCircle size={17} aria-hidden="true" /> Send booking on WhatsApp
            </button>
            <p className="mt-4 text-sm text-[var(--mz-muted)]">
              Or use the{' '}
              <Link to={`/contact?service=${encodeURIComponent(shootType)}`} className="inline-flex items-center gap-1 font-semibold text-[var(--mz-accent)] underline underline-offset-4">
                enquiry form <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              .
            </p>
          </div>
        </form>
      </main>
      <ServicesSlideshow />
    </>
  )
}

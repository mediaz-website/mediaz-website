import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowUpRight, CalendarDays, Camera, Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import ServicesSlideshow from '../components/ServicesSlideshow'
import BookingDetailsForm from '../components/BookingDetailsForm'
import { bookingLines, emptyBooking, validateBooking } from '../lib/booking'
import type { BookingDetails } from '../lib/booking'
import { whatsappLink } from '../lib/lead'
import { BOOKING_TOKEN_PERCENT } from '../lib/packages'
import { StudioStrip } from '../components/StudioVisual'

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
  const [booking, setBooking] = useState<BookingDetails>(emptyBooking)
  const [formError, setFormError] = useState('')

  const message = useMemo(() => {
    return [
      'Hi Mediazz Hub, I would like to book a shoot.',
      `Shoot type: ${shootType}`,
      ...bookingLines({ ...booking, purpose: shootType }),
      '',
      `Please share the quote and token payment details. I understand I will pay only a ${BOOKING_TOKEN_PERCENT}% token to lock my date, the remaining balance will be payable later as discussed with your team, and your team will confirm the date and time on my email and WhatsApp.`,
    ].join('\n')
  }, [shootType, booking])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const error = validateBooking({ ...booking, purpose: shootType })
    setFormError(error)
    if (error) return
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }


  return (
    <>
      <PageMeta
        title="Book a Shoot"
        description="Book a professional shoot with Mediazz Hub across India. Fill a short form and pay only a booking token to lock your date; the balance is payable later."
      />
      <PageHero
        eyebrow="Book a Shoot · Across India"
        title={<>Tell us what<br /><span className="text-[var(--mz-accent)]">we are shooting.</span></>}
        description={`Choose your shoot type and fill the short booking form. You pay only a ${BOOKING_TOKEN_PERCENT}% token to lock your date — never the full amount here. Our team will confirm the date and time on your email and WhatsApp.`}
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
            <div className="mt-5">
              <BookingDetailsForm value={booking} onChange={setBooking} showPurpose={false} />
            </div>
            {formError && (
              <p className="mt-4 rounded-2xl border border-[var(--mz-line)] bg-[var(--mz-surface)] px-4 py-3 text-sm font-semibold leading-6" role="alert">
                {formError}
              </p>
            )}
            <button type="submit" className="mz-btn mt-6 w-full justify-center sm:w-auto">
              <MessageCircle size={17} aria-hidden="true" /> Send booking on WhatsApp
            </button>
            <p className="mt-4 text-sm leading-7 text-[var(--mz-muted)]">
              After you send the form, our team will share the quote and token payment details on WhatsApp.
              Your date is locked once the {BOOKING_TOKEN_PERCENT}% token is paid; the remaining balance is
              payable later, as discussed with our team.
            </p>
            <p className="mt-4 text-sm text-[var(--mz-muted)]">
              Or use the{' '}
              <Link to={`/contact?service=${encodeURIComponent(shootType)}`} className="inline-flex items-center gap-1 font-semibold text-[var(--mz-accent)] underline underline-offset-4">
                enquiry form <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              .
            </p>
          </div>
        </form>
        <div className="mx-auto mt-16 max-w-[1440px]">
          <StudioStrip />
        </div>
      </main>
      <ServicesSlideshow />
    </>
  )
}

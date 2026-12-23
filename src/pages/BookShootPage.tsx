import { ArrowUpRight, CalendarCheck, Check, MessageCircle, Package } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import { whatsappLink } from '../lib/lead'
import { BOOKING_TOKEN_PERCENT, formatINR, packages, tokenSplit } from '../lib/packages'
import { photos } from '../lib/photos'

export default function BookShootPage() {
  return (
    <>
      <PageMeta title="Book a Shoot in Indore & Across India" description="Book a professional shoot with Mediazz Hub across India. Choose a package and pay only a booking token to lock your date, or send a short enquiry." />
      <PageHero eyebrow="Book a Shoot · Across India"
        title={<>Choose a package,<br /><span className="text-[var(--mz-accent)]">lock your date.</span></>}
        description={`Pick a package below and fill the short booking form on the Packages page. You pay only a ${BOOKING_TOKEN_PERCENT}% token to lock your date — never the full amount here. Our team confirms the date and time on your email and WhatsApp, and may reschedule once to a mutually convenient time if needed.`} />
      <main className="px-5 pb-24 sm:px-8 lg:px-14" data-mz-book-shoot>
        <div className="mx-auto max-w-[1440px]">
          <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            <Package size={24} className="text-[var(--mz-accent)]" aria-hidden="true" /> Option 1 — Book with a package
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {packages.map((plan) => (
              <li key={plan.id}>
                <article className={`mz-card flex h-full flex-col overflow-hidden ${plan.popular ? 'outline outline-2 outline-[var(--mz-accent)]' : ''}`}>
                  <img src={plan.image} alt={plan.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mz-eyebrow">{plan.category}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">{plan.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-[var(--mz-muted)]">{plan.tagline}</p>
                    <p className="mt-4 font-display text-3xl font-bold">{formatINR(plan.startingPrice)} <span className="text-sm font-normal text-[var(--mz-muted)]">{plan.unit}</span></p>
                    <p className="mt-1 text-sm font-semibold">Book with {formatINR(tokenSplit(plan.startingPrice).tokenInr)} token ({BOOKING_TOKEN_PERCENT}%)</p>
                    <Link to="/packages" className="mz-btn mt-6 justify-center"><CalendarCheck size={16} aria-hidden="true" /> Book {plan.name}</Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-7 text-[var(--mz-muted)]">
            Need something different? <Link to="/packages" className="font-semibold text-[var(--mz-accent)] underline underline-offset-4">Build your own package</Link> service by service.
          </p>

          <section className="mz-card mt-14 grid overflow-hidden lg:grid-cols-2" aria-labelledby="enquiry-option">
            <img src={photos.cafeInterior.src} alt={photos.cafeInterior.alt} loading="lazy" className="h-full min-h-56 w-full object-cover" />
            <div className="p-7 sm:p-10">
              <p className="mz-eyebrow">Option 2 — Not sure yet?</p>
              <h2 id="enquiry-option" className="mt-3 font-display text-3xl font-bold tracking-tight">Send a short enquiry instead.</h2>
              <p className="mt-3 leading-7 text-[var(--mz-muted)]">No package, no payment. Just your name, number, email and what you want to enquire about — our team will call you back with the right plan.</p>
              <ul className="mt-5 space-y-2 text-sm leading-6">
                {['Takes less than a minute', 'No booking or payment needed', 'Reply on WhatsApp and email'].map((item) => (
                  <li key={item} className="flex gap-2.5"><Check size={16} className="mt-1 shrink-0 text-[var(--mz-accent)]" aria-hidden="true" /> {item}</li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className="mz-btn">Enquiry form <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <a href={whatsappLink('Hi Mediazz Hub, I would like to enquire about a shoot.')} target="_blank" rel="noreferrer" className="mz-btn-ghost"><MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp</a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}

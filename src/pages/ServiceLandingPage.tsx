import { ArrowUpRight, Check, MessageCircle, Sparkles } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import { Reveal } from '../components/Motion'
import { serviceWhatsappLink } from '../lib/lead'
import { servicePages } from '../lib/seoPages'

export default function ServiceLandingPage() {
  const { slug } = useParams()
  const page = servicePages.find((item) => item.slug === slug)
  if (!page) return <Navigate to="/services" replace />

  const url = `https://mediazhub.com${page.path}`
  const others = servicePages.filter((item) => item.slug !== page.slug)

  return (
    <>
      <PageMeta
        title={page.title}
        description={page.description}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${url}#service`,
            name: page.title,
            description: page.description,
            url,
            provider: { '@id': 'https://mediazhub.com/#organization' },
            areaServed: [
              { '@type': 'City', name: 'Indore' },
              { '@type': 'Country', name: 'India' },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            '@id': `${url}#faq`,
            mainEntity: page.faqs.map(([question, answer]) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mediazhub.com/' },
              { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://mediazhub.com/services' },
              { '@type': 'ListItem', position: 3, name: page.title, item: url },
            ],
          },
        ]}
      />
      <PageHero
        eyebrow={page.eyebrow}
        title={<>{page.h1}<br /><span className="text-[var(--mz-accent)]">{page.h1Accent}</span></>}
        description={page.intro}
      />
      <main className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={serviceWhatsappLink(page.enquiryService)} target="_blank" rel="noreferrer" className="mz-btn justify-center">
              <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
            </a>
            <Link to={`/contact?service=${encodeURIComponent(page.enquiryService)}`} className="mz-btn-ghost justify-center">
              Send an enquiry <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/book-a-shoot" className="mz-btn-ghost justify-center">
              Book a shoot <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {page.image ? (
            <figure className="mt-12 overflow-hidden rounded-3xl border border-[var(--mz-line)]">
              <img
                src={page.image.src}
                alt={page.image.alt}
                loading="lazy"
                decoding="async"
                width={1600}
                height={900}
                className="aspect-[16/9] w-full object-cover"
              />
              <figcaption className="bg-[var(--mz-surface)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--mz-muted)]">
                {page.image.label} · Mediazz Hub production
              </figcaption>
            </figure>
          ) : (
            <div className="mz-abstract mt-12 rounded-3xl border border-[var(--mz-line)] px-6 py-12 sm:px-10">
              <Sparkles size={28} aria-hidden="true" className="text-[var(--mz-accent)]" />
              <p className="mt-5 max-w-2xl font-display text-2xl font-bold tracking-tight sm:text-3xl">AI samples, shared on request.</p>
              <p className="mt-3 max-w-2xl leading-8 text-[var(--mz-muted)]">{page.imageNote}</p>
              <Link to="/portfolio#ai-production-portfolio" className="mz-btn-ghost mt-6 justify-center">
                View AI portfolio <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          )}

          <section aria-labelledby="includes-heading" className="mt-20">
            <p className="mz-eyebrow">What is included</p>
            <h2 id="includes-heading" className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Planned production, <span className="text-[var(--mz-accent)]">not just a camera.</span>
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {page.includes.map((item, index) => (
                <Reveal key={item.heading} delay={index * 0.05}>
                  <article className="mz-card h-full p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-bold tracking-tight">{item.heading}</h3>
                    <p className="mt-3 leading-8 text-[var(--mz-muted)]">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section aria-labelledby="usecases-heading" className="mt-20 grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div>
              <p className="mz-eyebrow">Who it is for</p>
              <h2 id="usecases-heading" className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Built for brands that need <span className="text-[var(--mz-accent)]">enquiries, not just content.</span>
              </h2>
              <p className="mt-5 max-w-xl leading-8 text-[var(--mz-muted)]">
                Based in Indore, shooting across India, and delivering AI media worldwide — one production partner from concept to final frame.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {page.useCases.map((item) => (
                <li key={item} className="mz-card flex items-start gap-3 p-5 font-semibold leading-7">
                  <Check size={19} aria-hidden="true" className="mt-1 shrink-0 text-[var(--mz-accent-2)]" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="process-heading" className="mt-20">
            <p className="mz-eyebrow">How we work</p>
            <h2 id="process-heading" className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">From brief to delivery.</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {page.process.map(([heading, text], index) => (
                <li key={heading} className="mz-card p-6">
                  <span className="font-mono text-xs tracking-[0.2em] text-[var(--mz-accent)]">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{heading}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--mz-muted)]">{text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="faq-heading" className="mt-20">
            <p className="mz-eyebrow">Common questions</p>
            <h2 id="faq-heading" className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Before you enquire.</h2>
            <div className="mt-8 divide-y divide-[var(--mz-line)] border-y border-[var(--mz-line)]">
              {page.faqs.map(([question, answer]) => (
                <details key={question} className="group py-6">
                  <summary className="cursor-pointer list-none pr-8 font-display text-lg font-bold tracking-tight marker:hidden sm:text-xl">
                    {question}
                  </summary>
                  <p className="mt-3 max-w-3xl leading-8 text-[var(--mz-muted)]">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <nav aria-label="More services" className="mt-20">
            <p className="mz-eyebrow">More services in Indore</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {others.map((item) => (
                <Link key={item.slug} to={item.path} className="mz-card group p-6">
                  <span className="font-display text-xl font-bold tracking-tight">{item.title}</span>
                  <span className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--mz-accent-2)]">
                    Explore <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-8 text-sm leading-7 text-[var(--mz-muted)]">
              Read our <Link className="font-bold text-[var(--mz-accent-2)] underline underline-offset-4" to="/blog">production guides on the Mediazz Hub blog</Link>,
              browse <Link className="font-bold text-[var(--mz-accent-2)] underline underline-offset-4" to="/portfolio">our work by category</Link>,
              or compare <Link className="font-bold text-[var(--mz-accent-2)] underline underline-offset-4" to="/packages">shoot packages</Link>.
            </p>
          </nav>
        </div>
      </main>
    </>
  )
}

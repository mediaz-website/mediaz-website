import { ArrowUpRight, Camera, Clapperboard, Globe2, MessageCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import { whatsappLink } from '../lib/lead'
import { photos } from '../lib/photos'

const stats: Array<[string, string]> = [
  ['500+', 'Projects completed'],
  ['2023', 'Journey began'],
  ['14', 'Capabilities'],
  ['Indore', 'Based in Madhya Pradesh'],
]
const pillars = [
  { icon: Camera, title: 'On-ground shoots across India', text: 'Commercial films, brand shoots, reels, product photography, podcasts and event coverage — planned, shot and edited by one team.' },
  { icon: Sparkles, title: 'AI media, delivered worldwide', text: 'AI video, AI images, AI voiceover and automation workflows for brands anywhere in the world, delivered remotely.' },
  { icon: Clapperboard, title: 'Concept to final cut', text: 'Creative direction, production planning, shooting, editing and delivery stay under one roof, so nothing is lost between teams.' },
  { icon: Globe2, title: 'Built for leads, not just looks', text: 'Every frame is made to help your brand get enquiries — content your customers actually respond to.' },
]

export default function AboutPage() {
  return (
    <>
      <PageMeta title="About Our Indore Media Production House" description="Mediazz Hub is an Indore-based creative media production house, established 2023, with 500+ projects: AI media worldwide and on-ground shoots across India." />
      <PageHero eyebrow="About Mediazz Hub · Est. 2023"
        title={<>Create. Capture.<br /><span className="text-[var(--mz-accent)]">Connect.</span></>}
        description="Mediazz Hub is an Indore-based creative media production house. We produce AI media for clients worldwide and run professional on-ground shoots across India — one minimal, professional team from concept to final frame." />
      <main className="px-5 pb-24 sm:px-8 lg:px-14" data-mz-about>
        <div className="mx-auto max-w-[1440px]">
          <ul className="grid grid-cols-3 gap-3 sm:gap-4" aria-label="Our shoot photography">
            {[photos.cafeInterior, photos.chaiMoments, photos.coffeeCup].map((photo) => (
              <li key={photo.src} className="group relative overflow-hidden rounded-3xl border border-[var(--mz-line)]">
                <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="mz-chip absolute bottom-3 left-3 !bg-[var(--mz-surface)]">{photo.label}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[var(--mz-line)] bg-[var(--mz-line)] lg:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label} className="bg-[var(--mz-surface)] px-5 py-6">
                <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{value}</dd>
                <dt className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--mz-muted)]">{label}</dt>
              </div>
            ))}
          </dl>

          <section className="mt-16 grid items-start gap-10 lg:grid-cols-2" aria-labelledby="story-heading">
            <div>
              <p className="mz-eyebrow">Our story</p>
              <h2 id="story-heading" className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">A production house built for how brands grow today.</h2>
              <p className="mt-5 leading-8 text-[var(--mz-muted)]">
                We started in Indore in 2023 with a simple belief: good content should bring business, not just
                look good. Since then we have completed 500+ projects across cafes, restaurants, hotels, salons,
                fashion, events and growing brands — combining real on-ground production with AI media workflows
                that keep quality high and turnaround fast.
              </p>
              <p className="mt-4 leading-8 text-[var(--mz-muted)]">
                Whether you need a one-day shoot in your city or a month of AI-powered content delivered remotely,
                you work with one team that plans, shoots, edits and delivers.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/packages" className="mz-btn">View packages <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <a href={whatsappLink('Hi Mediazz Hub, I would like to discuss my project.')} target="_blank" rel="noreferrer" className="mz-btn-ghost"><MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp</a>
              </div>
            </div>
            <img src={photos.sandwichPlate.src} alt={photos.sandwichPlate.alt} loading="lazy" className="aspect-[4/3] w-full rounded-3xl border border-[var(--mz-line)] object-cover" />
          </section>

          <section className="mt-16" aria-labelledby="what-heading">
            <p className="mz-eyebrow">What we do</p>
            <h2 id="what-heading" className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Two production worlds, one team.</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <li key={pillar.title} className="mz-card p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--mz-accent)_14%,transparent)] text-[var(--mz-accent)]">
                    <pillar.icon size={21} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--mz-muted)]">{pillar.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-14 grid gap-4 lg:grid-cols-2">
              <article className="mz-card p-7 sm:p-8">
                <p className="mz-eyebrow">Our vision</p>
                <p className="mt-4 font-display text-2xl font-bold leading-snug tracking-tight">To become a recognised creative media production partner for businesses across India.</p>
                <p className="mt-3 leading-7 text-[var(--mz-muted)]">Helping brands communicate their value through strong visual storytelling and professional media — from concept and planning to shooting and final editing, under one roof.</p>
              </article>
              <article className="mz-card p-7 sm:p-8">
                <p className="mz-eyebrow">Who we help</p>
                <p className="mt-4 leading-7 text-[var(--mz-muted)]">Small and medium businesses, startups, D2C and e-commerce brands, product manufacturers and established brands that need professional visual content for branding, advertising, marketing and product presentation.</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Industries we create for">
                  {['Fashion & apparel','Food, restaurants & cafes','Beauty & personal care','Jewellery & accessories','Furniture & home decor','Fitness & lifestyle','Manufacturing & retail','Real estate & hospitality','Healthcare & education','Automotive'].map((industry) => (
                    <li key={industry} className="mz-chip">{industry}</li>
                  ))}
                </ul>
              </article>
            </div>
            <div className="mt-4 mz-card p-7 sm:p-8">
              <p className="mz-eyebrow">Core services</p>
              <ul className="mt-5 grid gap-x-8 gap-y-3 text-sm leading-6 sm:grid-cols-2 lg:grid-cols-4">
                {['Commercial video production','Product photography','Product videography','Brand shoots','Social media reels','Commercial photography','Creative strategy & pre-production','Editing & post-production'].map((service) => (
                  <li key={service} className="border-t border-[var(--mz-line)] pt-3 font-semibold">{service}</li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-7 text-[var(--mz-muted)]">We work as a production partner, not just a camera or editing vendor: every production choice considers your product, audience and marketing objective.</p>
            </div>
            <p className="mt-8 text-sm leading-7 text-[var(--mz-muted)]">
              Explore <Link to="/services" className="font-semibold text-[var(--mz-accent)] underline underline-offset-4">all services</Link>, see{' '}
              <Link to="/portfolio" className="font-semibold text-[var(--mz-accent)] underline underline-offset-4">our work</Link>, or send a{' '}
              <Link to="/contact" className="font-semibold text-[var(--mz-accent)] underline underline-offset-4">short enquiry</Link>.
            </p>
          </section>
        </div>
      </main>
    </>
  )
}

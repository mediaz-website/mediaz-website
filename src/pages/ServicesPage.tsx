import {
  ArrowDownRight, ArrowUpRight, Bot, Camera, Clapperboard, Code2,
  Film, Image, Megaphone, MessageCircle, Mic2, Search, Share2, Sparkles, Video, Workflow,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { PageMeta } from '../components/PageFrame'
import { Reveal } from '../components/Motion'
import { serviceWhatsappLink } from '../lib/lead'
import { photos } from '../lib/photos'
const serviceImages: Record<string, { src: string; alt: string }> = {
  'commercial-advertising-shoots': photos.starterTray,
  'product-brand-photography': photos.hummusPlatter,
  'reels-video-production': photos.shakeGlass,
  'events-live-coverage': photos.chaiMoments,
}

const aiServices = [
  { slug: 'ai-video-production', title: 'AI Video Production', text: 'Promotional films, product videos, AI ads, reels, explainers and virtual influencer content.', icon: Clapperboard, tag: 'Video & motion' },
  { slug: 'ai-voiceover-audio', title: 'AI Voiceover & Audio', text: 'Natural-sounding voiceovers, narration, multilingual audio and sound support for campaigns.', icon: Mic2, tag: 'Voice & sound' },
  { slug: 'ai-image-creative-production', title: 'AI Image & Creative Production', text: 'Campaign visuals, product concepts, creative assets and image-generation workflows.', icon: Image, tag: 'Visual creation' },
  { slug: 'ai-automation-workflows', title: 'AI Automation & Workflows', text: 'Custom workflows for content planning, production coordination, approvals and repetitive tasks.', icon: Workflow, tag: 'Systems & automation' },
  { slug: 'social-media-management', title: 'Social Media & Profile Management', text: 'Content calendars, profile management, publishing workflows and ongoing social support.', icon: Share2, tag: 'Digital presence' },
  { slug: 'website-development', title: 'Website Development', text: 'Business websites, landing pages and digital experiences designed around your goals.', icon: Code2, tag: 'Web experiences' },
  { slug: 'seo-aeo', title: 'SEO & AEO', text: 'Search and answer-engine optimisation to make your brand easier to discover online.', icon: Search, tag: 'Search visibility' },
  { slug: 'ai-tools-integrations', title: 'AI Tools & Integrations', text: 'Practical AI assistants, connected tools and integrations that help teams work smarter.', icon: Bot, tag: 'Connected tools' },
]

const groundServices = [
  { slug: 'commercial-advertising-shoots', title: 'Commercial & Advertising Shoots', text: 'Campaign films, ad shoots, brand commercials and promotional productions.', icon: Megaphone, tag: 'Campaign production' },
  { slug: 'product-brand-photography', title: 'Product & Brand Photography', text: 'Studio and location photography, catalogues, ecommerce visuals and brand imagery.', icon: Camera, tag: 'Photography' },
  { slug: 'reels-video-production', title: 'Reels & Video Production', text: 'On-location reels, social videos, corporate films, interviews and brand stories.', icon: Video, tag: 'Video production' },
  { slug: 'podcast-interview-production', title: 'Podcast & Interview Production', text: 'Multi-camera podcasts, interviews, founder stories and professional studio shoots.', icon: Mic2, tag: 'Audio & conversation' },
  { slug: 'events-live-coverage', title: 'Events & Live Coverage', text: 'Event films, live coverage, highlight edits and brand activations across India.', icon: Film, tag: 'Events' },
  { slug: 'short-films-documentaries', title: 'Short Films & Documentaries', text: 'Documentaries, short films, institutional films and visual storytelling.', icon: Clapperboard, tag: 'Film & storytelling' },
]

function CapabilityCard({ item, index, }: { item: typeof aiServices[number] | typeof groundServices[number]; index: number }) {
  const Icon = item.icon
  return (
    <Reveal delay={(index % 4) * 0.05} className="h-full">
      <article id={`service-${item.slug}`} className="group flex h-full scroll-mt-32 flex-col border border-white/10 bg-[#201e1a] p-6 transition duration-500 hover:-translate-y-1 hover:border-[#c5a46d]/65 hover:bg-[#28241e] sm:p-7">
        {serviceImages[item.slug] && <img src={serviceImages[item.slug].src} alt={serviceImages[item.slug].alt} loading="lazy" decoding="async" width={1200} height={675} className="-mx-6 -mt-6 mb-6 aspect-[16/9] w-[calc(100%+3rem)] max-w-none object-cover sm:-mx-7 sm:-mt-7 sm:w-[calc(100%+3.5rem)]" />}
        <div className="flex items-start justify-between gap-4">
          <span className="flex size-12 items-center justify-center border border-[#c5a46d]/35 bg-[#c5a46d]/10 text-[#e0bd7e]"><Icon size={21} strokeWidth={1.5} /></span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/35">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <p className="mt-8 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#c5a46d]">{item.tag}</p>
        <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">{item.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">{item.text}</p>
        <span className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4">
          <a href={serviceWhatsappLink(item.title)} target="_blank" rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-[#e0bd7e]">
            <MessageCircle size={15} aria-hidden="true" /> WhatsApp enquiry
          </a>
          <Link to={`/contact?service=${encodeURIComponent(item.title)}`}
            className="inline-flex min-h-11 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-[#e0bd7e]">
            Enquiry form <ArrowUpRight size={15} />
          </Link>
        </span>
      </article>
    </Reveal>
  )
}

export default function ServicesPage() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const targetId = decodeURIComponent(location.hash.slice(1))
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 450)
    return () => window.clearTimeout(timer)
  }, [location.hash])

  return (
    <>
      <PageMeta
        title="Media Production Services in Indore"
        description="Enquire for Mediazz Hub services in Indore: AI video, voiceover, images and automation, plus commercial shoots, photography, reels and films across India."
        schema={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": "https://mediazhub.com/services#webpage",
          "url": "https://mediazhub.com/services",
          "name": "Media Production Services",
          "description": "AI media production and on-ground creative production services from Mediazz Hub.",
          "mainEntity": [
            { "@type": "Service", "name": "Commercial & Advertising Films", "provider": { "@id": "https://mediazhub.com/#organization" }, "areaServed": "India" },
            { "@type": "Service", "name": "Product Photography & Videography", "provider": { "@id": "https://mediazhub.com/#organization" }, "areaServed": "India" },
            { "@type": "Service", "name": "Brand Shoots & Reels Production", "provider": { "@id": "https://mediazhub.com/#organization" }, "areaServed": "India" },
            { "@type": "Service", "name": "Podcast & Interview Production", "provider": { "@id": "https://mediazhub.com/#organization" }, "areaServed": "India" },
            { "@type": "Service", "name": "AI Media Production & Automation", "provider": { "@id": "https://mediazhub.com/#organization" }, "areaServed": ["India", "Worldwide"] },
            { "@type": "Service", "name": "Creative Strategy & Campaign Production", "provider": { "@id": "https://mediazhub.com/#organization" }, "areaServed": "India" }
          ],
          "publisher": { "@id": "https://mediazhub.com/#organization" },
          "inLanguage": "en-IN"
        }}
      />
      <main className="overflow-hidden bg-[#0b0b0d] text-white">
        <section className="relative flex min-h-[78vh] items-end border-b border-white/10 px-6 pb-14 pt-36 lg:min-h-[82vh] lg:px-12 lg:pb-20">
          <div className="absolute inset-0">
            <div className="mz-abstract h-full w-full" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0d] via-[#0b0b0d]/90 to-[#0b0b0d]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-transparent to-[#0b0b0d]/30" />
          </div>
          <div className="relative mx-auto grid w-full max-w-[1440px] gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <Reveal>
              <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.35em] text-[#d0b27c]"><span className="h-px w-9 bg-[#c5a46d]" /> Two production worlds. One creative partner.</p>
              <h1 className="max-w-4xl font-display text-[clamp(2.55rem,12vw,8.5rem)] font-extrabold leading-[.88] tracking-[-.075em]">Media production<br /><span className="text-[#d8bb87]">services in Indore.</span></h1>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">From AI-powered media and smart automation to real-world shoots and films — explore every way Mediazz Hub can bring your brand to life.</p>
            </Reveal>
            <Reveal delay={0.12} className="grid gap-3 sm:grid-cols-2">
              <a href="#ai-production" className="group border border-[#c5a46d]/55 bg-[#c5a46d]/10 p-5 backdrop-blur-sm transition hover:bg-[#c5a46d]/20 sm:p-6">
                <Sparkles className="mb-8 text-[#e0bd7e]" size={25} />
                <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[#e0bd7e]">01 / Worldwide</span>
                <strong className="mt-2 block font-display text-xl leading-tight sm:text-2xl">AI Media & Technology</strong>
                <span className="mt-4 flex items-center gap-2 text-xs text-white/60">Explore AI services <ArrowDownRight size={15} className="transition-transform group-hover:translate-y-1" /></span>
              </a>
              <a href="#on-ground-production" className="group border border-white/20 bg-black/20 p-5 backdrop-blur-sm transition hover:border-[#c5a46d]/55 hover:bg-white/5 sm:p-6">
                <Camera className="mb-8 text-[#e0bd7e]" size={25} />
                <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">02 / Pan India</span>
                <strong className="mt-2 block font-display text-xl leading-tight sm:text-2xl">On-ground Production</strong>
                <span className="mt-4 flex items-center gap-2 text-xs text-white/60">Explore shoot services <ArrowDownRight size={15} className="transition-transform group-hover:translate-y-1" /></span>
              </a>
            </Reveal>
            <div className="flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/40 lg:col-span-2"><span>Concept & strategy</span><span>Production & execution</span><span>Editing & delivery</span><span>Indore · India · Worldwide</span></div>
          </div>
        </section>

        <section aria-label="Popular services in Indore" className="border-b border-white/10 bg-[#141416] py-12 lg:py-16">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#d5b77e]">Popular services in Indore</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ['/services/video-production-in-indore', 'Video Production Company in Indore'],
                ['/services/product-photography-in-indore', 'Product Photography in Indore'],
                ['/services/ad-film-production-in-indore', 'Ad Film Production in Indore'],
                ['/services/ai-video-production-in-indore', 'AI Video Production in Indore'],
              ].map(([to, label]) => (
                <Link key={to} to={to} className="group flex min-h-16 items-center justify-between gap-4 border border-white/15 bg-white/[0.035] px-5 py-4 font-display text-base font-bold leading-snug tracking-tight text-white transition hover:border-[#c5a46d]/65 hover:bg-[#c5a46d]/10">
                  {label}
                  <ArrowUpRight size={17} aria-hidden="true" className="shrink-0 text-[#e0bd7e] transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="services-grid" className="scroll-mt-24 border-y border-white/10 bg-[#1d1a16] py-16 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <div className="mb-10 max-w-2xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#d5b77e]">Two ways to create</p>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.06em] text-white sm:text-5xl">Choose your <span className="text-[#d5b77e]">production world.</span></h2>
              <p className="mt-4 text-sm leading-relaxed text-white/55">Both production teams, their services and selected work — side by side, in one view.</p>
            </div>
            <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
              <section id="ai-production" className="scroll-mt-28 border border-[#c5a46d]/35 bg-[#141416] p-5 sm:p-7 lg:p-8">
                <div className="mb-7 border-b border-[#c5a46d]/25 pb-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#d5b77e]">01 / Worldwide</p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.05em] text-white sm:text-4xl">AI Media & Technology</h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">AI-powered videos, images, voiceovers, digital content and intelligent automation — created and delivered remotely for brands worldwide.</p>
                  <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.2em] text-[#d5b77e]">AI media production · Remote collaboration · Worldwide delivery</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{aiServices.map((item, index) => <CapabilityCard key={item.slug} item={item} index={index} />)}</div>
                <div className="mt-8 border border-[#c5a46d]/30 bg-[#c5a46d]/[0.07] p-5 sm:p-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#d5b77e]">AI media & automation</p>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">Ideas transformed with AI.</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">Our AI production portfolio is being prepared. Ask us on WhatsApp and we will share relevant AI samples for your project.</p>
                  <Link to="/portfolio#ai-production-portfolio" className="mt-5 inline-flex items-center gap-3 bg-[#c5a46d] px-5 py-3.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#0b0b0d] transition hover:bg-[#e0bd7e]">View AI portfolio <ArrowUpRight size={15} /></Link>
                </div>
              </section>

              <section id="on-ground-production" className="scroll-mt-28 border border-white/15 bg-[#191714] p-5 sm:p-7 lg:p-8">
                <div className="mb-7 border-b border-white/15 pb-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#d5b77e]">02 / Pan India</p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-[-0.05em] text-white sm:text-4xl">On-ground Production</h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">Physical shoots with real locations, people and production crews — from planning and filming to final editing, available across India.</p>
                  <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">Shoot planning · On-location execution · Pan India coverage</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{groundServices.map((item, index) => <CapabilityCard key={item.slug} item={item} index={index} />)}</div>
                <div className="mt-8 border border-white/15 bg-white/[0.035] p-5 sm:p-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#d5b77e]">Actual work · On-ground production</p>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-white sm:text-2xl">The craft behind every frame.</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">Browse commercial shoots, product photography, reels, brand films, podcasts and other productions delivered by our crew.</p>
                  <Link to="/portfolio#on-ground-portfolio" className="mt-5 inline-flex items-center gap-3 border border-[#c5a46d] px-5 py-3.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#e0bd7e] transition hover:bg-[#c5a46d] hover:text-[#0b0b0d]">View on-ground portfolio <ArrowUpRight size={15} /></Link>
                </div>
              </section>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 bg-[#0d0c0a] py-20 lg:py-28">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 lg:flex-row lg:items-end lg:px-12">
            <div className="max-w-3xl"><p className="mb-5 text-[10px] font-bold uppercase tracking-[0.35em] text-[#d5b77e]">One brief. The right production mix.</p><h2 className="font-display text-4xl font-extrabold leading-tight tracking-[-.06em] sm:text-6xl">Not sure which route <span className="text-[#d5b77e]">fits your idea?</span></h2><p className="mt-5 max-w-xl text-sm leading-relaxed text-white/55">Tell us what you want to create. We’ll recommend the right combination of AI media, on-ground production and automation.</p></div>
            <Link to="/contact" className="inline-flex w-fit items-center gap-3 bg-[#c5a46d] px-7 py-5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0b0b0d] transition hover:bg-[#e0bd7e]">Plan a project <ArrowUpRight size={17} /></Link>
          </div>
        </section>
      </main>
    </>
  )
}

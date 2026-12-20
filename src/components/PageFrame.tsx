import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

export function PageMeta({ title, description, image, schema }: { title: string; description: string; image?: string; schema?: Record<string, unknown> | Record<string, unknown>[] }) {
  useEffect(() => {
    const fullTitle = `${title} | Mediazz Hub`
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`
    document.title = fullTitle

    const setMeta = (selector: string, attribute: 'name' | 'property', key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(attribute, key)
        document.head.appendChild(element)
      }
      element.content = value
    }

    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'Mediazz Hub')
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN')
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', image ? 'summary_large_image' : 'summary')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)

    const imageMeta = document.head.querySelector<HTMLMetaElement>('meta[property="og:image"]')
    if (image) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', image)
      setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image)
    } else {
      imageMeta?.remove()
      document.head.querySelector('meta[name="twitter:image"]')?.remove()
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl
  }, [description, image, title])
  return schema ? <script id="page-jsonld" type="application/ld+json">{JSON.stringify(schema)}</script> : null
}


export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: string; image?: string }) {
  return (
    <section className="mz-abstract relative overflow-hidden px-5 pb-20 pt-40 sm:px-8 lg:px-14 lg:pb-28 lg:pt-48">
      <div aria-hidden="true" className="mz-orb -right-24 top-10 hidden size-[24rem] lg:block" />
      <div className="relative z-10 mx-auto max-w-[1440px]">
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="mz-eyebrow">{eyebrow}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}
          className="mt-6 max-w-4xl font-display text-[clamp(2.3rem,11vw,6.5rem)] font-bold leading-[.92] tracking-[-0.04em]">
          {title}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .26 }}
          className="mt-7 max-w-2xl text-base leading-8 text-[var(--mz-muted)] sm:text-lg">
          {description}
        </motion.p>
      </div>
    </section>
  )
}

export function SectionHeading({ eyebrow, title, detail }: { eyebrow: string; title: ReactNode; detail?: string }) {
  return (
    <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-20 lg:flex-row lg:items-end">
      <div>
        <p className="mz-eyebrow flex items-center gap-3"><span className="h-px w-7 bg-[var(--mz-accent)]" />{eyebrow}</p>
        <h2 className="mt-5 max-w-3xl font-display text-5xl font-bold leading-[.95] tracking-tight sm:text-6xl">{title}</h2>
      </div>
      {detail && <p className="max-w-sm border-l border-[var(--mz-line)] pl-5 text-sm leading-relaxed text-[var(--mz-muted)]">{detail}</p>}
    </div>
  )
}

/* Real photo ho to photo, warna abstract panel — demo image kabhi real kaam jaisi nahi dikhegi. */
export function PageImage({ src, alt, className = '' }: { src?: string; alt: string; className?: string }) {
  if (!src) {
    return (
      <div role="img" aria-label={alt} className={`mz-abstract relative overflow-hidden rounded-3xl border border-[var(--mz-line)] ${className}`}>
        <span className="absolute bottom-5 left-5 z-10 mz-chip bg-[color-mix(in_srgb,var(--mz-bg)_60%,transparent)]">Real work photo coming soon</span>
      </div>
    )
  }
  return (
    <div className={`overflow-hidden rounded-3xl border border-[var(--mz-line)] ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
    </div>
  )
}

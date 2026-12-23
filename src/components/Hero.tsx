import { useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { Camera, Play, Sparkles, Clapperboard } from 'lucide-react'
import IntentCards from './IntentCards'
import { photos } from '../lib/photos'

const stats = [
  ['500+', 'Projects completed'],
  ['2023', 'Journey began'],
  ['14', 'Capabilities'],
  ['India → World', 'AI worldwide · Shoots across India'],
]

export default function Hero() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef(0)

  // Pause the 3D animation off-screen (battery/performance).
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => scene.classList.toggle('mz-3d-paused', !entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(scene)
    return () => observer.disconnect()
  }, [])

  // Mouse parallax tilt — fine pointers only, motion permitting.
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const scene = sceneRef.current
    if (!scene) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      scene.style.setProperty('--mz-tilt-y', `${(-14 + x * 18).toFixed(2)}deg`)
      scene.style.setProperty('--mz-tilt-x', `${(-8 - y * 14).toFixed(2)}deg`)
    })
  }

  return (
    <section id="top" onMouseMove={handleMouseMove} className="mz-abstract relative flex items-center overflow-hidden pt-24 sm:pt-28 ">
      {/* Code-only 3D animation: CSS perspective layers, no images.
          Colours come from theme variables — contrasting in every theme. */}
      <div ref={sceneRef} aria-hidden="true" data-mz-3d-hero
        className="mz-3d-scene -right-[42%] top-14 h-[16rem] w-[16rem] sm:-right-[6%] sm:top-[7%] sm:h-[30rem] sm:w-[30rem] lg:right-[3%] lg:top-1/2 lg:h-[36rem] lg:w-[36rem] lg:-translate-y-1/2">
        <div className="mz-3d-stage">
          <div className="mz-3d-floor" />
          <div className="mz-3d-ring" />
          <div className="mz-3d-ring mz-3d-ring-2" />
          <div className="mz-3d-card" />
          <div className="mz-3d-orbit" />
          <div className="mz-3d-play"><Play size={26} fill="currentColor" /></div>
          <span className="mz-3d-chip mz-3d-chip-a"><Sparkles size={15} /> AI Media</span>
          <span className="mz-3d-chip mz-3d-chip-b"><Camera size={15} /> On-ground Shoots</span>
          <span className="mz-3d-chip mz-3d-chip-c"><Clapperboard size={15} /> Concept → Final Cut</span>
        </div>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-10 sm:px-8 sm:pb-14 lg:px-14">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="mz-eyebrow flex items-center gap-3 leading-[1.9]">
          <span className="hidden h-px w-10 shrink-0 bg-[var(--mz-accent-2)] sm:block" />
          Video production company in Indore · Est. 2023
        </motion.p>
        <h1 className="mt-5 font-display text-[clamp(2.6rem,12vw,6.5rem)] font-bold leading-[.98] tracking-[-0.05em] sm:mt-7 sm:leading-[.88]">
          <motion.span initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .12 }} className="block">Create.</motion.span>
          <motion.span initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .28 }} className="mz-outline-text block">Capture.</motion.span>
          <motion.span initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .44 }} className="block text-[var(--mz-accent)]">Connect.</motion.span>
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .62 }}
          className="mt-7 flex flex-col gap-6 sm:mt-9 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-base leading-7 text-[var(--mz-muted)] sm:text-lg sm:leading-8">
            Mediazz Hub is a video production company in Indore. From concept to shoot to final editing — commercial videos, product photography, ad films, brand shoots and reels for SMBs, startups, D2C brands and manufacturers, plus AI media delivered worldwide.
          </p>
          <p className="text-sm font-semibold leading-6 text-[var(--mz-muted)]">
            500+ projects · Since 2023 · Indore based, shoots across India
          </p>
        </motion.div>
        <IntentCards />
        <ul className="mt-10 grid grid-cols-3 gap-3 sm:mt-12 sm:gap-4" aria-label="Recent shoot photography">
          {[photos.hummusPlatter, photos.cafeInterior, photos.mocktailGlass].map((photo) => (
            <li key={photo.src} className="group relative overflow-hidden rounded-3xl border border-[var(--mz-line)]">
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width={800} height={600} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="mz-chip absolute bottom-3 left-3 !bg-[var(--mz-surface)]">{photo.label}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-10 grid sm:mt-14 grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[var(--mz-line)] bg-[var(--mz-line)] lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="bg-[color-mix(in_srgb,var(--mz-surface)_88%,transparent)] px-4 py-5 backdrop-blur sm:px-6 sm:py-6">
              <dt className="order-2 mt-1 block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--mz-muted)] sm:tracking-[0.2em]">{label}</dt>
              <dd className="font-display text-2xl font-bold tracking-tight sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

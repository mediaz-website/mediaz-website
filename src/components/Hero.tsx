import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MousePointerClick } from 'lucide-react'
import { Link } from 'react-router-dom'

const stats = [
  ['500+', 'Projects completed'],
  ['2023', 'Journey began'],
  ['14', 'Capabilities'],
  ['India → World', 'AI worldwide · Shoots across India'],
]

export default function Hero() {
  return (
    <section id="top" className="mz-abstract relative flex min-h-[100svh] items-center overflow-hidden pt-28">
      <div aria-hidden="true" className="mz-orb -right-32 top-[16%] hidden size-[30rem] lg:block" />
      <div aria-hidden="true" className="mz-orb -left-40 bottom-[6%] hidden size-[22rem] opacity-60 lg:block" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-14 sm:px-8 lg:px-14">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="mz-eyebrow flex items-center gap-3">
          <span className="h-px w-10 bg-[var(--mz-accent-2)]" />
          Indore-based creative media production house · Est. 2023
        </motion.p>
        <h1 className="mt-7 font-display text-[clamp(3.4rem,11vw,9.5rem)] font-bold leading-[.88] tracking-[-0.05em]">
          <motion.span initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .12 }} className="block">Create.</motion.span>
          <motion.span initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .28 }} className="mz-outline-text block">Capture.</motion.span>
          <motion.span initial={{ opacity: 0, y: 44 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .44 }} className="block text-[var(--mz-accent)]">Connect.</motion.span>
        </h1>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .62 }}
          className="mt-9 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-base leading-8 text-[var(--mz-muted)] sm:text-lg">
            AI media production and editing for the world, professional on-ground shoots across India —
            one minimal, professional team from concept to final frame.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/contact" className="mz-btn">Start a project <ArrowUpRight size={16} /></Link>
            <Link to="/services" className="mz-btn-ghost">Explore services</Link>
          </div>
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[var(--mz-muted)]">
          <MousePointerClick size={15} className="text-[var(--mz-accent-2)]" />
          Ek secret: upar logo par click karo — poori website ka theme badal jayega.
        </motion.p>
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[var(--mz-line)] bg-[var(--mz-line)] lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="bg-[color-mix(in_srgb,var(--mz-surface)_88%,transparent)] px-6 py-6 backdrop-blur">
              <dt className="order-2 mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--mz-muted)]">{label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--mz-muted)]">
          <ArrowDown size={14} className="animate-bounce" /> Scroll to explore
        </p>
      </div>
    </section>
  )
}

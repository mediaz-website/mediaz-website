import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, Palette, X } from 'lucide-react'
import { whatsappLink } from '../lib/lead'
import { THEMES, useTheme } from '../lib/theme'

const links = [
  { to: '/portfolio', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/packages', label: 'Packages' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState('')
  const location = useLocation()
  const { themeName, nextThemeName, cycleTheme } = useTheme()

  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  function handleLogoClick() {
    const next = cycleTheme()
    const nextName = THEMES.find((item) => item.id === next)?.name ?? next
    setToast(`${nextName} theme is on — click the logo again to switch`)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--mz-line)] bg-[color-mix(in_srgb,var(--mz-bg)_82%,transparent)] backdrop-blur-xl transition-colors duration-500">
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
        <div className="flex items-center gap-3">
          <button type="button" onClick={handleLogoClick}
            title={`Change theme — current: ${themeName}, next: ${nextThemeName}`}
            aria-label={`Mediazz Hub logo. Click to change the theme. Current theme: ${themeName}. Next: ${nextThemeName}.`}
            className="group flex items-center gap-3 rounded-full pr-2 text-left">
            <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-[var(--mz-line)] bg-[var(--mz-surface)] transition-transform duration-500 group-hover:rotate-[20deg] group-active:scale-95">
              <img src="/mediazz-logo.png" alt="" className="size-9 object-contain" />
              <span className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-[var(--mz-accent)] text-[var(--mz-on-accent)]">
                <Palette size={10} aria-hidden="true" />
              </span>
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-bold tracking-tight">Mediazz Hub</span>
              <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.24em] text-[var(--mz-muted)] sm:block">
                Logo click = {nextThemeName} theme
              </span>
            </span>
          </button>
          <span className="mz-chip hidden lg:inline-flex" aria-live="polite">
            <span className="size-1.5 rounded-full bg-[var(--mz-accent-2)]" />{themeName}
          </span>
        </div>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}
              className={({ isActive }) => `text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[var(--mz-accent-2)] ${isActive ? 'text-[var(--mz-accent-2)]' : 'text-[var(--mz-muted)]'}`}>
              {link.label}
            </NavLink>
          ))}
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mz-btn !min-h-11 !px-5 !py-2.5"><MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp</a>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Send a WhatsApp enquiry"
            className="grid size-11 place-items-center rounded-full bg-[var(--mz-accent)] text-[var(--mz-on-accent)]">
            <MessageCircle size={19} aria-hidden="true" />
          </a>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-11 place-items-center rounded-full border border-[var(--mz-line)] lg:hidden">
          {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[var(--mz-line)] lg:hidden" aria-label="Mobile">
            <div className="space-y-1 px-5 py-4">
              {links.map((link) => (
                <Link key={link.to} to={link.to} className="block rounded-xl px-3 py-3 font-display text-2xl font-semibold hover:bg-[var(--mz-surface)]">{link.label}</Link>
              ))}
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mz-btn mt-3 w-full justify-center">
                <MessageCircle size={17} aria-hidden="true" /> Chat on WhatsApp
              </a>
              <p className="px-3 pb-2 pt-3 text-xs text-[var(--mz-muted)]">Theme: <strong>{themeName}</strong> — click the logo above to change it.</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {toast && (
          <motion.p key={toast} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} role="status"
            className="absolute left-1/2 top-[5.25rem] w-max max-w-[92vw] -translate-x-1/2 rounded-full border border-[var(--mz-line)] bg-[var(--mz-surface)] px-4 py-2 text-center text-xs font-semibold shadow-xl">
            {toast}
          </motion.p>
        )}
      </AnimatePresence>
    </header>
  )
}

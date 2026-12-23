import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { whatsappLink } from '../lib/lead'
import { useTheme } from '../lib/theme'

const links = [
  { to: '/portfolio', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/packages', label: 'Packages' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog', desktopClassName: 'hidden xl:block' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { theme, setTheme } = useTheme()

  useEffect(() => setOpen(false), [location.pathname])


  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--mz-line)] bg-[color-mix(in_srgb,var(--mz-bg)_82%,transparent)] backdrop-blur-xl transition-colors duration-500">
      <div className="mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:px-14">
        <div className="flex items-center gap-2 sm:gap-3">
          <Link to="/" aria-label="Mediazz Hub — go to home page"
            className="group flex items-center gap-2 rounded-full pr-1 sm:gap-3 sm:pr-2 text-left">
            <span className="relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full border border-[var(--mz-line)] bg-[var(--mz-surface)] transition-transform duration-500 group-hover:scale-105 group-active:scale-95">
              <img src="/icons/icon-192.png" alt="" width={36} height={36} decoding="async" className="size-9 object-contain" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-bold tracking-tight">Mediazz Hub</span>
              <span className="mt-1 hidden text-[9px] font-semibold uppercase tracking-[0.24em] text-[var(--mz-muted)] sm:block">
                Create · Capture · Connect
              </span>
            </span>
          </Link>
          <span className="inline-flex items-center rounded-full border border-[var(--mz-line)] bg-[var(--mz-surface)] p-1" role="group" aria-label="Colour theme">
            <button type="button" onClick={() => setTheme('ivory')} aria-pressed={theme === 'ivory'}
              aria-label="Light theme (Ivory)" title="Light theme"
              className={`grid size-7 place-items-center sm:size-8 rounded-full transition-colors ${theme === 'ivory' ? 'bg-[var(--mz-accent)] text-[var(--mz-on-accent)]' : 'text-[var(--mz-muted)] hover:text-[var(--mz-text)]'}`}>
              <Sun size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setTheme('midnight')} aria-pressed={theme === 'midnight'}
              aria-label="Dark theme" title="Dark theme"
              className={`grid size-7 place-items-center sm:size-8 rounded-full transition-colors ${theme === 'midnight' ? 'bg-[var(--mz-accent)] text-[var(--mz-on-accent)]' : 'text-[var(--mz-muted)] hover:text-[var(--mz-text)]'}`}>
              <Moon size={16} aria-hidden="true" />
            </button>
          </span>
        </div>
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Main">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}
              className={({ isActive }) => `${'desktopClassName' in link ? link.desktopClassName : ''} text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[var(--mz-accent-2)] ${isActive ? 'text-[var(--mz-accent-2)]' : 'text-[var(--mz-muted)]'}`}>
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
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

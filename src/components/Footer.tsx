import { Link } from 'react-router-dom'
import { ArrowUpRight, Camera, Mail, MapPin, MessageCircle } from 'lucide-react'
import { whatsappLink } from '../lib/lead'

export default function Footer() {
  return (
    <footer className="border-t border-[var(--mz-line)] bg-[var(--mz-surface)] transition-colors duration-500">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <p className="flex items-center gap-3">
              <img src="/icons/icon-192.png" alt="" width={44} height={44} loading="lazy" decoding="async" className="size-11 rounded-full border border-[var(--mz-line)] object-contain" />
              <span className="font-display text-2xl font-bold tracking-tight">Mediazz Hub</span>
            </p>
            <p className="mt-5 leading-8 text-[var(--mz-muted)]">
              Independent creative media production house. Create. Capture. Connect.
              AI media worldwide, on-ground shoots across India.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm font-semibold">
            <Link className="hover:text-[var(--mz-accent-2)]" to="/">Home</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/about">About</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/services">Services</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/portfolio">Work</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/packages">Packages</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/book-a-shoot">Book a Shoot</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/contact">Contact</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/blog">Blog</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/services/video-production-in-indore">Video Production in Indore</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/services/product-photography-in-indore">Product Photography in Indore</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/services/ad-film-production-in-indore">Ad Films in Indore</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/services/ai-video-production-in-indore">AI Video Production</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/privacy-policy">Privacy</Link>
            <Link className="hover:text-[var(--mz-accent-2)]" to="/terms-of-service">Terms</Link>
          </nav>
          <address className="space-y-3 text-sm not-italic">
            <a className="flex items-center gap-3 font-semibold hover:text-[var(--mz-accent-2)]" href={whatsappLink()} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> WhatsApp · +91 83580 63254
            </a>
            <a className="flex items-center gap-3 font-semibold hover:text-[var(--mz-accent-2)]" href="mailto:mediazzhub@gmail.com">
              <Mail size={17} /> mediazzhub@gmail.com
            </a>
            <a className="flex items-center gap-3 font-semibold hover:text-[var(--mz-accent-2)]" href="https://www.instagram.com/mediazz_hub/" target="_blank" rel="noreferrer">
              <Camera size={17} /> @mediazz_hub <ArrowUpRight size={14} />
            </a>
            <p className="flex items-center gap-3 text-[var(--mz-muted)]"><MapPin size={17} /> Indore, Madhya Pradesh, India</p>
          </address>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--mz-line)] pt-7 text-xs text-[var(--mz-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mediazz Hub. All rights reserved.</p>
          <p className="font-semibold uppercase tracking-[0.22em]">Indore · India · Worldwide</p>
        </div>
      </div>
    </footer>
  )
}

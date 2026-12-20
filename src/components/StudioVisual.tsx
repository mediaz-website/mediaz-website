import { useEffect, useRef } from 'react'

/**
 * Code-generated animated photography illustrations (SVG + CSS).
 * Decorative studio gear scenes — camera, lens, softbox, lighting rig,
 * clapperboard, film strip. These are illustrations, NOT photos and
 * never presented as client work. Colours come from theme variables,
 * so every theme (Ivory default) stays contrasting. Animation pauses
 * off-screen; prefers-reduced-motion is handled in index.css.
 */
export type StudioVariant = 'camera' | 'lens' | 'softbox' | 'clapper' | 'lighting' | 'film'

const variants: StudioVariant[] = ['camera', 'softbox', 'lens', 'clapper', 'lighting', 'film']

export function studioVariantFor(index: number): StudioVariant {
  return variants[Math.abs(index) % variants.length]
}

function Scene({ variant }: { variant: StudioVariant }) {
  const ink = 'var(--mz-text)'
  const accent = 'var(--mz-accent)'
  const accent2 = 'var(--mz-accent-2)'
  const surface = 'var(--mz-surface)'
  const line = 'color-mix(in srgb, var(--mz-text) 55%, transparent)'

  if (variant === 'camera') {
    return (
      <g className="mz-sv-float">
        <rect x="34" y="58" width="132" height="84" rx="14" fill={surface} stroke={ink} strokeWidth="3" />
        <rect x="78" y="42" width="44" height="20" rx="6" fill={surface} stroke={ink} strokeWidth="3" />
        <circle cx="52" cy="74" r="5" fill={accent} className="mz-sv-blink" />
        <circle cx="100" cy="100" r="30" fill="none" stroke={ink} strokeWidth="3" />
        <g className="mz-sv-aperture" style={{ transformOrigin: '100px 100px' }}>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path key={deg} d="M100 100 L100 74 A26 26 0 0 1 122.5 87 Z" fill={accent2} opacity="0.55" transform={`rotate(${deg} 100 100)`} />
          ))}
        </g>
        <circle cx="100" cy="100" r="11" fill={accent} />
        <circle cx="96" cy="96" r="3.5" fill={surface} />
        <path d="M70 142 L58 176 M100 142 L100 178 M130 142 L142 176" stroke={line} strokeWidth="4" strokeLinecap="round" />
      </g>
    )
  }
  if (variant === 'lens') {
    return (
      <g className="mz-sv-float">
        <circle cx="100" cy="96" r="58" fill={surface} stroke={ink} strokeWidth="3" />
        <circle cx="100" cy="96" r="44" fill="none" stroke={line} strokeWidth="2" strokeDasharray="4 6" className="mz-sv-spin-slow" style={{ transformOrigin: '100px 96px' }} />
        <g className="mz-sv-aperture" style={{ transformOrigin: '100px 96px' }}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <path key={deg} d="M100 96 L100 58 A38 38 0 0 1 136 84 Z" fill={accent} opacity="0.5" transform={`rotate(${deg} 100 96)`} />
          ))}
        </g>
        <circle cx="100" cy="96" r="16" fill={accent2} />
        <circle cx="93" cy="89" r="5" fill={surface} />
        <path d="M52 168 h96" stroke={line} strokeWidth="4" strokeLinecap="round" />
        <circle cx="162" cy="44" r="4" fill={accent} className="mz-sv-blink" />
        <circle cx="40" cy="52" r="3" fill={accent2} className="mz-sv-blink" />
      </g>
    )
  }
  if (variant === 'softbox') {
    return (
      <g>
        <g className="mz-sv-rays" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity="0.8">
          <path d="M118 62 L152 44" />
          <path d="M124 92 L164 92" />
          <path d="M118 122 L152 140" />
        </g>
        <g className="mz-sv-float">
          <path d="M48 46 L104 66 L104 118 L48 138 Z" fill={surface} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <path d="M48 46 L104 66 L104 118 L48 138 Z" fill={accent} opacity="0.18" className="mz-sv-glow" />
          <path d="M60 58 L92 70 M60 126 L92 114 M62 92 L92 92" stroke={line} strokeWidth="2" />
          <path d="M76 132 L76 160 M76 160 L56 180 M76 160 L96 180" stroke={ink} strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      </g>
    )
  }
  if (variant === 'clapper') {
    return (
      <g className="mz-sv-float">
        <g className="mz-sv-clap" style={{ transformOrigin: '44px 74px' }}>
          <rect x="40" y="50" width="122" height="24" rx="5" fill={ink} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${52 + i * 24} 50 l12 0 l-8 24 l-12 0 Z`} fill={surface} />
          ))}
        </g>
        <rect x="40" y="78" width="122" height="82" rx="8" fill={surface} stroke={ink} strokeWidth="3" />
        <path d="M54 102 h94 M54 124 h64 M54 146 h80" stroke={line} strokeWidth="4" strokeLinecap="round" />
        <circle cx="146" cy="146" r="9" fill={accent} className="mz-sv-blink" />
        <path d="M140 146 l5 4 l8 -9" stroke={surface} strokeWidth="2.5" fill="none" strokeLinecap="round" transform="translate(-3 -1)" />
      </g>
    )
  }
  if (variant === 'lighting') {
    return (
      <g>
        <path d="M100 26 v18" stroke={line} strokeWidth="3" strokeLinecap="round" />
        <g className="mz-sv-sway" style={{ transformOrigin: '100px 26px' }}>
          <path d="M66 78 L100 44 L134 78 Z" fill={surface} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="100" cy="86" r="15" fill={accent} className="mz-sv-glow" />
          <path d="M74 112 L58 146 M100 118 L100 156 M126 112 L142 146" stroke={accent} strokeWidth="3" strokeLinecap="round" className="mz-sv-rays" />
        </g>
        <path d="M46 176 h108" stroke={line} strokeWidth="4" strokeLinecap="round" />
        <circle cx="52" cy="52" r="3.5" fill={accent2} className="mz-sv-blink" />
        <circle cx="152" cy="60" r="3" fill={accent} className="mz-sv-blink" />
      </g>
    )
  }
  // film strip
  return (
    <g>
      <rect x="26" y="52" width="148" height="92" rx="10" fill={ink} />
      <g className="mz-sv-filmroll">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x={34 + i * 48} y="60" width="8" height="12" rx="2" fill={surface} opacity="0.85" />
            <rect x={34 + i * 48} y="124" width="8" height="12" rx="2" fill={surface} opacity="0.85" />
            <rect x={46 + i * 48} y="78" width="32" height="40" rx="4" fill={i % 2 ? accent2 : accent} opacity="0.75" />
          </g>
        ))}
      </g>
      <circle cx="100" cy="98" r="13" fill={surface} />
      <path d="M96 90 l12 8 l-12 8 Z" fill={accent} />
    </g>
  )
}

export default function StudioVisual({
  variant = 'camera',
  className = '',
  label,
}: {
  variant?: StudioVariant
  className?: string
  label?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  // Pause animation when off-screen (mobile battery/perf).
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => el.classList.toggle('mz-sv-paused', !entry.isIntersecting),
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`mz-sv ${className}`} aria-hidden="true" data-mz-studio-visual={variant}>
      <svg viewBox="0 0 200 200" className="h-full w-full" role="presentation" focusable="false">
        <circle cx="100" cy="100" r="86" fill="color-mix(in srgb, var(--mz-accent) 8%, transparent)" />
        <circle cx="100" cy="100" r="86" fill="none" stroke="color-mix(in srgb, var(--mz-text) 18%, transparent)" strokeDasharray="3 7" className="mz-sv-spin-slow" style={{ transformOrigin: '100px 100px' }} />
        <Scene variant={variant} />
      </svg>
      {label && (
        <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--mz-muted)]">
          {label}
        </span>
      )}
    </div>
  )
}

/** Animated studio strip for hero / page headers. */
export function StudioStrip({ className = '' }: { className?: string }) {
  const items: { variant: StudioVariant; label: string }[] = [
    { variant: 'camera', label: 'Camera' },
    { variant: 'softbox', label: 'Softbox' },
    { variant: 'lens', label: 'Lens' },
    { variant: 'clapper', label: 'Production' },
    { variant: 'lighting', label: 'Lighting' },
    { variant: 'film', label: 'Final Cut' },
  ]
  return (
    <div className={`grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4 ${className}`} data-mz-studio-strip>
      {items.map((item) => (
        <div key={item.variant} className="mz-card relative overflow-hidden p-2 pb-6">
          <StudioVisual variant={item.variant} label={item.label} className="relative aspect-square w-full" />
        </div>
      ))}
    </div>
  )
}

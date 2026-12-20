import { Reveal } from './Motion'

const steps = [
  ['01', 'Discover', 'Understanding your brand, audience and goal — and the story worth telling.'],
  ['02', 'Concept', 'Creative direction, visual approach and production planning.'],
  ['03', 'Create', 'AI generation or an on-ground shoot — whichever format fits best.'],
  ['04', 'Craft', 'Editing, colour, sound and finishing for every platform.'],
  ['05', 'Deliver', 'Final files, cutdowns and launch-ready assets, delivered on time.'],
]

const industries = [
  'Automotive', 'Fashion & Clothing', 'D2C & Ecommerce', 'Food & Hospitality',
  'Events & Entertainment', 'Real Estate', 'Education', 'Beauty & Lifestyle',
  'Sports & Fitness', 'Music & Performing Arts', 'Travel & Experiences', 'Corporate Brands',
]

export default function ServicesSlideshow() {
  return (
    <section aria-label="Process and industries" className="relative overflow-hidden border-y border-[var(--mz-line)] bg-[var(--mz-surface)] py-24 transition-colors duration-500 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <p className="mz-eyebrow">How we work</p>
        <h2 className="mt-5 font-display text-5xl font-bold tracking-tight sm:text-6xl">
          From idea to screen in <span className="text-[var(--mz-accent)]">five steps.</span>
        </h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-[var(--mz-line)] bg-[var(--mz-line)] md:grid-cols-3 xl:grid-cols-5">
          {steps.map(([number, title, text], index) => (
            <li key={number} className="bg-[var(--mz-bg)] p-7 transition-colors duration-500">
              <Reveal delay={index * 0.06}>
                <p className="font-mono text-sm text-[var(--mz-accent-2)]">{number}</p>
                <h3 className="mt-8 font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--mz-muted)]">{text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-16 overflow-hidden" aria-label="Industries we serve">
        <div className="mz-marquee gap-3 pr-3">
          {[...industries, ...industries].map((industry, index) => (
            <span key={`${industry}-${index}`} className="mz-chip whitespace-nowrap !px-5 !py-2.5 !text-xs">{industry}</span>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-[1440px] px-5 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--mz-muted)] sm:px-8 lg:px-14">
        Collaborations include Jeep · Tata IPL Fanpark · MG / Morris Garages
      </p>
    </section>
  )
}

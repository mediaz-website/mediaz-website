import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHero, PageMeta } from '../components/PageFrame'
import { Reveal } from '../components/Motion'
import { whatsappLink } from '../lib/lead'
import { blogPosts } from '../lib/seoPages'

export function BlogIndexPage() {
  return (
    <>
      <PageMeta
        title="Media Production Blog & Guides from Indore"
        description="Practical guides from Mediazz Hub, Indore — choosing a video production company, product photography planning, and AI video versus traditional shoots."
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': 'https://mediazhub.com/blog#blog',
          url: 'https://mediazhub.com/blog',
          name: 'Mediazz Hub Blog',
          publisher: { '@id': 'https://mediazhub.com/#organization' },
          inLanguage: 'en-IN',
          blogPost: blogPosts.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.title,
            url: `https://mediazhub.com${post.path}`,
            description: post.description,
          })),
        }}
      />
      <PageHero
        eyebrow="Blog · Production guides"
        title={<>Useful answers,<br /><span className="text-[var(--mz-accent)]">before you book.</span></>}
        description="Practical guides from our Indore production team on video, photography and AI media — written to help you plan a better shoot and ask better questions."
      />
      <main className="px-5 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.06}>
              <article className="mz-card flex h-full flex-col overflow-hidden">
                {post.image ? (
                  <img src={post.image.src} alt={post.image.alt} loading="lazy" decoding="async" width={1200} height={675} className="aspect-[16/9] w-full object-cover" />
                ) : (
                  <div className="mz-abstract grid aspect-[16/9] w-full place-items-center">
                    <Sparkles size={34} aria-hidden="true" className="text-[var(--mz-accent)]" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--mz-accent-2)]">
                    {post.category} · {post.readingTime}
                  </p>
                  <h2 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight">{post.title}</h2>
                  <p className="mt-3 flex-1 leading-7 text-[var(--mz-muted)]">{post.description}</p>
                  <Link to={post.path} className="mt-6 inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--mz-accent-2)]">
                    Read the guide <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </main>
    </>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((item) => item.slug === slug)
  if (!post) return <Navigate to="/blog" replace />

  const url = `https://mediazhub.com${post.path}`
  const others = blogPosts.filter((item) => item.slug !== post.slug)

  return (
    <>
      <PageMeta
        title={post.title}
        description={post.description}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${url}#article`,
            headline: post.title,
            description: post.description,
            url,
            mainEntityOfPage: url,
            author: { '@id': 'https://mediazhub.com/#organization' },
            publisher: { '@id': 'https://mediazhub.com/#organization' },
            inLanguage: 'en-IN',
            articleSection: post.category,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mediazhub.com/' },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://mediazhub.com/blog' },
              { '@type': 'ListItem', position: 3, name: post.title, item: url },
            ],
          },
        ]}
      />
      <PageHero
        eyebrow={`${post.category} · ${post.readingTime}`}
        title={post.title}
        description={post.intro}
      />
      <main className="px-5 pb-24 sm:px-8 lg:px-14">
        <article className="mx-auto max-w-3xl">
          {post.image && (
            <figure className="overflow-hidden rounded-3xl border border-[var(--mz-line)]">
              <img src={post.image.src} alt={post.image.alt} loading="lazy" decoding="async" width={1600} height={900} className="aspect-[16/9] w-full object-cover" />
              <figcaption className="bg-[var(--mz-surface)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--mz-muted)]">
                {post.image.label} · Mediazz Hub production
              </figcaption>
            </figure>
          )}
          {post.sections.map((section) => (
            <section key={section.heading} className="mt-14">
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)} className="mt-5 text-base leading-8 text-[var(--mz-muted)] sm:text-lg sm:leading-9">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="mt-6 space-y-3">
                  {section.list.map((item) => (
                    <li key={item} className="mz-card px-5 py-4 font-semibold leading-7">{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <aside className="mz-abstract mt-16 rounded-3xl border border-[var(--mz-line)] p-7 sm:p-10">
            <p className="mz-eyebrow">Plan your project</p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Talk to our Indore production team.
            </h2>
            <p className="mt-4 leading-8 text-[var(--mz-muted)]">
              Explore <Link className="font-bold text-[var(--mz-accent-2)] underline underline-offset-4" to={post.relatedServicePath}>{post.relatedServiceLabel}</Link>,
              or send us your goal and timeline — we will suggest the right format and next step.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mz-btn justify-center">Chat on WhatsApp</a>
              <Link to="/contact" className="mz-btn-ghost justify-center">Send an enquiry <ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </aside>

          <nav aria-label="More guides" className="mt-16">
            <p className="mz-eyebrow">More guides</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {others.map((item) => (
                <Link key={item.slug} to={item.path} className="mz-card group p-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--mz-accent-2)]">{item.category}</span>
                  <span className="mt-3 block font-display text-xl font-bold leading-tight tracking-tight">{item.title}</span>
                  <span className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--mz-accent-2)]">
                    Read <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </nav>
        </article>
      </main>
    </>
  )
}

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const baseUrl = 'https://mediazhub.com'
const pages = [
  {
    path: '/',
    title: 'Video Production Company in Indore | Mediazz Hub',
    description: 'Mediazz Hub is a video production company in Indore for brand films, product photography, ad films and reels across India, plus AI media production worldwide. WhatsApp or send an enquiry.',
  },
  {
    path: '/about',
    title: 'About Our Indore Media Production House | Mediazz Hub',
    description: 'Mediazz Hub is an Indore-based creative media production house, established 2023, with 500+ projects: AI media worldwide and on-ground shoots across India.',
  },
  {
    path: '/services',
    title: 'Media Production Services in Indore | Mediazz Hub',
    description: 'Enquire for Mediazz Hub services in Indore: AI video, voiceover, images and automation, plus commercial shoots, photography, reels and films across India.',
  },
  {
    path: '/services/video-production-in-indore',
    title: 'Video Production Company in Indore | Mediazz Hub',
    description: 'Mediazz Hub is a video production company in Indore for brand films, reels, corporate videos and commercial shoots across India. Chat on WhatsApp or send an enquiry.',
  },
  {
    path: '/services/product-photography-in-indore',
    title: 'Product Photography in Indore | Mediazz Hub',
    description: 'Product photography in Indore by Mediazz Hub — studio and location shoots for food, hospitality, retail and D2C brands, with catalogue, ecommerce and campaign visuals.',
  },
  {
    path: '/services/ad-film-production-in-indore',
    title: 'Ad Film Production in Indore | Mediazz Hub',
    description: 'Ad film production in Indore by Mediazz Hub — concept, shoot and edit for brand commercials, promotional films and social media ad creatives across India.',
  },
  {
    path: '/services/ai-video-production-in-indore',
    title: 'AI Video Production in Indore | Mediazz Hub',
    description: 'AI video production by Mediazz Hub, Indore — AI ads, product videos, explainers and reels delivered worldwide, with real on-ground shoots across India when needed.',
  },
  {
    path: '/services/ai-media-production',
    title: 'AI Media Production & Technology Solutions in Indore | Mediazz Hub',
    description: 'Mediazz Hub provides AI media production and video editing worldwide, alongside professional on-ground shoots across India, AI voiceovers, images, automation and digital solutions.',
  },
  {
    path: '/portfolio',
    title: 'Our Work — Video & Photography Portfolio | Mediazz Hub',
    description: 'Mediazz Hub work across 21 categories — hospitality, automobiles, fashion, salon, real estate, events and more — on-ground production across India and AI production worldwide.',
  },
  {
    path: '/book-a-shoot',
    title: 'Book a Shoot in Indore & Across India | Mediazz Hub',
    description: 'Book a professional shoot with Mediazz Hub across India. Choose a package and pay only a booking token to lock your date, or send a short enquiry.',
  },
  {
    path: '/packages',
    title: 'Video Production & Shoot Packages in Indore | Mediazz Hub',
    description: 'Mediazz Hub packages for shoots and AI media, plus a custom package builder. Pay only a booking token to lock your date; the balance is payable later.',
  },
  {
    path: '/contact',
    title: 'Contact Us in Indore | Mediazz Hub',
    description: 'Send a short enquiry to Mediazz Hub, Indore — name, WhatsApp number, email and your topic. Our team will get back to you.',
  },
  {
    path: '/blog',
    title: 'Media Production Blog & Guides from Indore | Mediazz Hub',
    description: 'Practical guides from Mediazz Hub, Indore — choosing a video production company, product photography planning, and AI video versus traditional shoots.',
  },
  {
    path: '/blog/how-to-choose-video-production-company-in-indore',
    title: 'How to Choose a Video Production Company in Indore | Mediazz Hub',
    description: 'Choosing a video production company in Indore? Check portfolio fit, planning process, deliverables and communication before you book — a practical checklist for brands.',
  },
  {
    path: '/blog/product-photography-checklist-for-indore-brands',
    title: 'Product Photography Checklist for Indore Brands | Mediazz Hub',
    description: 'A practical product photography checklist for Indore brands — shot lists, styling, backgrounds and deliverables for catalogue, ecommerce and social media photos.',
  },
  {
    path: '/blog/ai-video-production-vs-traditional-shoot',
    title: 'AI Video Production vs Traditional Shoot: Which Fits Your Brand? | Mediazz Hub',
    description: 'AI video production or a traditional shoot? Compare cost drivers, trust, speed and best use cases, and learn when a hybrid approach works best for your brand.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Mediazz Hub',
    description: 'Read how Mediazz Hub collects, uses, stores and protects information shared through mediazhub.com.',
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service | Mediazz Hub',
    description: 'Read the terms governing use of the Mediazz Hub website and enquiries for its creative production and digital services.',
  },
]

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
}

function replaceRequired(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error('Could not find ' + label + ' in dist/index.html')
  return html.replace(pattern, replacement)
}

const template = await readFile(resolve('dist/index.html'), 'utf8')
const sitemap = await readFile(resolve('public/sitemap.xml'), 'utf8')
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
const expectedUrls = pages.map((page) => baseUrl + (page.path === '/' ? '/' : page.path))

if (new Set(expectedUrls).size !== expectedUrls.length) {
  throw new Error('Duplicate route found in static SEO page configuration.')
}
if (sitemapUrls.length !== expectedUrls.length || expectedUrls.some((url) => !sitemapUrls.includes(url))) {
  throw new Error('public/sitemap.xml does not exactly match the configured static SEO routes.')
}

for (const page of pages) {
  const canonical = baseUrl + (page.path === '/' ? '/' : page.path)
  const title = escapeAttribute(page.title)
  const description = escapeAttribute(page.description)
  let html = template

  html = replaceRequired(html, /<title>[^<]*<\/title>/i, '<title>' + title + '</title>', 'title')
  html = replaceRequired(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/i, '<meta name="description" content="' + description + '" />', 'meta description')
  html = replaceRequired(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i, '<link rel="canonical" href="' + canonical + '" />', 'canonical')
  html = replaceRequired(html, /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?\s*>/i, '<meta property="og:title" content="' + title + '" />', 'Open Graph title')
  html = replaceRequired(html, /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?\s*>/i, '<meta property="og:description" content="' + description + '" />', 'Open Graph description')
  html = replaceRequired(html, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?\s*>/i, '<meta property="og:url" content="' + canonical + '" />', 'Open Graph URL')
  html = replaceRequired(html, /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?\s*>/i, '<meta name="twitter:title" content="' + title + '" />', 'Twitter title')
  html = replaceRequired(html, /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?\s*>/i, '<meta name="twitter:description" content="' + description + '" />', 'Twitter description')

  const outputPath = resolve('dist', page.path === '/' ? 'index.html' : page.path.slice(1) + '/index.html')
  await mkdir(dirname(outputPath), { recursive: true })
  await writeFile(outputPath, html)

  const checks = [
    [/<title>[^<]+<\/title>/i, 'title'],
    [/name="description"\s+content="[^"]+"/i, 'description'],
    [/rel="canonical"\s+href="[^"]+"/i, 'canonical'],
    [/property="og:title"\s+content="[^"]+"/i, 'Open Graph title'],
    [/property="og:description"\s+content="[^"]+"/i, 'Open Graph description'],
    [/property="og:url"\s+content="[^"]+"/i, 'Open Graph URL'],
    [/name="twitter:title"\s+content="[^"]+"/i, 'Twitter title'],
    [/name="twitter:description"\s+content="[^"]+"/i, 'Twitter description'],
  ]
  for (const [pattern, label] of checks) {
    if (!pattern.test(html)) throw new Error('Generated page ' + page.path + ' is missing ' + label)
  }
  if ((html.match(/rel="canonical"/gi) || []).length !== 1) {
    throw new Error('Generated page ' + page.path + ' must contain exactly one canonical link.')
  }
}

console.log('Generated and validated route-specific SEO HTML for ' + pages.length + ' routes.')

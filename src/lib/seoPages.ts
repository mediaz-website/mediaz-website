import { photos } from './photos'
import type { Photo } from './photos'

/**
 * SEO Module 1 (2026-12-23): keyword-targeted service landing pages and
 * starter blog articles. Copy uses only verified facts — Indore base,
 * AI media worldwide, on-ground shoots across India. No client names,
 * reviews, awards, prices or street address.
 */

export type ServicePage = {
  slug: string
  path: string
  /** PageMeta appends " | Mediazz Hub" */
  title: string
  description: string
  eyebrow: string
  h1: string
  h1Accent: string
  intro: string
  image?: Photo
  imageNote?: string
  includes: Array<{ heading: string; text: string }>
  useCases: string[]
  process: Array<[string, string]>
  faqs: Array<[string, string]>
  enquiryService: string
}

export const servicePages: ServicePage[] = [
  {
    slug: 'video-production-in-indore',
    path: '/services/video-production-in-indore',
    title: 'Video Production Company in Indore',
    description:
      'Mediazz Hub is a video production company in Indore for brand films, reels, corporate videos and commercial shoots across India. Chat on WhatsApp or send an enquiry.',
    eyebrow: 'Video Production · Indore · Across India',
    h1: 'Video production company',
    h1Accent: 'in Indore.',
    intro:
      'Mediazz Hub is an Indore-based video production company creating brand films, reels, corporate videos and commercial content for businesses that need more than a camera — they need a clear idea, a planned shoot and a polished final edit. We are based in Indore and run on-ground shoots across India, so your project can start locally and scale wherever your audience is.',
    image: photos.cafeInterior,
    includes: [
      { heading: 'Brand and corporate films', text: 'Company profiles, founder stories, interviews and culture films that explain what your business does and why it matters, in a format people actually finish watching.' },
      { heading: 'Reels and social video', text: 'Vertical, platform-ready reels and short-form series planned around hooks, locations and repeatable formats — not one-off clips with no follow-up.' },
      { heading: 'Commercial and promotional video', text: 'Product launches, offer films, hospitality and retail content, and campaign videos built around one clear message and one clear call to action.' },
      { heading: 'Editing and finishing', text: 'Cuts, captions, sound, colour and platform-ready versions for WhatsApp, Instagram, YouTube and your website, delivered in the sizes each channel needs.' },
    ],
    useCases: ['Restaurants, cafes and hospitality brands', 'Startups and D2C brands', 'Manufacturers and B2B companies', 'Salons, clinics and local services', 'Education and coaching institutes', 'Creators, podcasts and events'],
    process: [
      ['Understand the goal', 'We start with what the video must achieve — enquiries, bookings, awareness or trust — and who needs to watch it.'],
      ['Plan the shoot', 'Concept, shot list, location, people and schedule are fixed before the camera rolls, so shoot day stays focused.'],
      ['Shoot on location', 'Our crew films at your location in Indore or anywhere in India, covering the main film plus cutdowns and stills where useful.'],
      ['Edit and deliver', 'You receive edited, captioned, platform-ready files, with a clear revision round so the final version matches the brief.'],
    ],
    faqs: [
      ['Where is Mediazz Hub based, and where do you shoot?', 'We are based in Indore, Madhya Pradesh. On-ground video production is available across India, and AI media production is delivered worldwide.'],
      ['What kinds of videos can you produce?', 'Brand films, corporate videos, reels, product videos, interviews, podcasts, event coverage and promotional campaign content.'],
      ['How do I start a video project?', 'Send a WhatsApp message or a short enquiry with your goal and timeline. We will clarify the format, plan and next step before you commit to a shoot date.'],
      ['Can one shoot give us content for a full month?', 'Yes. A planned shoot day can cover a main film, several reels, cutdowns and photographs, so one production day feeds multiple channels.'],
    ],
    enquiryService: 'Video Production in Indore',
  },
  {
    slug: 'product-photography-in-indore',
    path: '/services/product-photography-in-indore',
    title: 'Product Photography in Indore',
    description:
      'Product photography in Indore by Mediazz Hub — studio and location shoots for food, hospitality, retail and D2C brands, with catalogue, ecommerce and campaign visuals.',
    eyebrow: 'Product Photography · Indore',
    h1: 'Product photography',
    h1Accent: 'in Indore.',
    intro:
      'Good product photography answers the buyer’s questions before they ask: What does it look like? How big is it? How does it feel to use? Mediazz Hub plans product shoots in Indore around those answers — clean catalogue images for listings, styled campaign frames for social media, and food and hospitality photography that makes people hungry, not just informed.',
    image: photos.hummusPlatter,
    includes: [
      { heading: 'Catalogue and ecommerce photography', text: 'Consistent, well-lit product images for websites, marketplaces and catalogues, shot to a repeatable style so new products match the old ones.' },
      { heading: 'Food and hospitality photography', text: 'Menu, cafe and restaurant photography with styling, props and lighting that show texture, freshness and portion honestly and appetisingly.' },
      { heading: 'Lifestyle and campaign visuals', text: 'Products in real use — hands, spaces and moments — for ads, social media and brand campaigns that need more than a plain background.' },
      { heading: 'Product video and reels', text: 'Short product films, unboxings, demos and reels from the same setup, so your launch has motion as well as stills.' },
    ],
    useCases: ['Food, cafe and restaurant menus', 'D2C and ecommerce product ranges', 'Retail and showroom catalogues', 'Hospitality and hotel content', 'Social media campaign creatives', 'Packaging and launch visuals'],
    process: [
      ['Share your product list', 'Tell us what needs shooting, where the images will be used and any style references you like.'],
      ['Plan styling and shots', 'We agree backgrounds, props, angles and a shot list per product before the shoot, so nothing important is missed.'],
      ['Shoot in studio or on location', 'Products can be shot at your location in Indore or sent to us; food and hospitality shoots happen where the food is served best.'],
      ['Retouch and deliver', 'Selected images are colour-corrected and retouched, then delivered in web, social and print-ready sizes.'],
    ],
    faqs: [
      ['Do you shoot products at our location in Indore?', 'Yes. We shoot on location across Indore and India, which works especially well for food, hospitality and large or fragile products.'],
      ['Can you match our existing catalogue style?', 'Yes. Share a few existing images and we will match lighting, background and framing so the new set sits naturally beside the old one.'],
      ['Do you also shoot product videos?', 'Yes. Product reels, demos and short films can be planned into the same shoot, which is usually more efficient than booking separately.'],
      ['How do I get a quote?', 'Send your product count and where the photos will be used on WhatsApp or through the enquiry form, and we will suggest the right shoot plan.'],
    ],
    enquiryService: 'Product Photography in Indore',
  },
  {
    slug: 'ad-film-production-in-indore',
    path: '/services/ad-film-production-in-indore',
    title: 'Ad Film Production in Indore',
    description:
      'Ad film production in Indore by Mediazz Hub — concept, shoot and edit for brand commercials, promotional films and social media ad creatives across India.',
    eyebrow: 'Ad Films · Commercials · Indore',
    h1: 'Ad film production',
    h1Accent: 'in Indore.',
    intro:
      'An ad film has a few seconds to earn attention and one job: make the viewer act. Mediazz Hub produces ad films and brand commercials from Indore for businesses across India — starting with the offer and the audience, then building the concept, shoot and edit around that single goal instead of decorating a message that was never clear.',
    image: photos.burgerHands,
    includes: [
      { heading: 'Concept and script', text: 'The hook, story and call to action are written before production, so every shot exists for a reason and the film works even with the sound off.' },
      { heading: 'Commercial shoot production', text: 'Location, casting, styling and crew planning for product, hospitality, retail and service brands, shot in Indore or on location across India.' },
      { heading: 'Social media ad creatives', text: 'Vertical and square cutdowns, hook variations and captioned versions made for Meta, Instagram and YouTube advertising formats.' },
      { heading: 'Edit, sound and finishing', text: 'Pacing, voiceover, music, graphics and colour that keep the brand recognisable and the offer impossible to miss.' },
    ],
    useCases: ['New product and menu launches', 'Festive and seasonal offers', 'Restaurant and cafe promotions', 'Retail and showroom campaigns', 'Service and clinic awareness ads', 'Brand introduction films'],
    process: [
      ['Define the offer', 'We clarify what is being sold, to whom, and what the viewer should do next — call, visit, book or buy.'],
      ['Write the concept', 'You approve the script and visual approach before production, so there are no surprises on shoot day.'],
      ['Produce the film', 'We shoot the main film plus planned cutdowns and stills, keeping the set efficient and the brand consistent.'],
      ['Deliver ad-ready versions', 'Final files arrive in the aspect ratios and lengths your ad platforms need, with captions where they help.'],
    ],
    faqs: [
      ['What is the difference between an ad film and a normal video?', 'An ad film is built around one offer and one action, with a hook in the first seconds. A general video can inform or entertain; an ad must convert attention into enquiries or sales.'],
      ['Can one ad shoot cover Instagram, YouTube and WhatsApp?', 'Yes. We plan the main film and its cutdowns together, so vertical, square and horizontal versions come from the same production.'],
      ['Do you help with the script and concept?', 'Yes. Concept, script and shot planning are part of the production process, and you approve the direction before we shoot.'],
      ['Where do you shoot ad films?', 'We are based in Indore and shoot on location across India. AI-assisted ad creatives can also be produced remotely where they fit the brief.'],
    ],
    enquiryService: 'Ad Film Production in Indore',
  },
  {
    slug: 'ai-video-production-in-indore',
    path: '/services/ai-video-production-in-indore',
    title: 'AI Video Production in Indore',
    description:
      'AI video production by Mediazz Hub, Indore — AI ads, product videos, explainers and reels delivered worldwide, with real on-ground shoots across India when needed.',
    eyebrow: 'AI Video Production · Indore · Worldwide',
    h1: 'AI video production',
    h1Accent: 'from Indore, for the world.',
    intro:
      'AI video production lets a brand show places, products and ideas that would be slow or expensive to shoot for real. Mediazz Hub, based in Indore, creates AI ads, product videos, explainers and reels for clients worldwide — and because we also run real on-ground shoots across India, we will tell you honestly when a camera will serve your brief better than a prompt.',
    imageNote:
      'Our AI production portfolio is being prepared. Ask us on WhatsApp and we will share relevant AI samples for your project.',
    includes: [
      { heading: 'AI ads and promotional films', text: 'Campaign films and offer creatives built with AI visuals, voiceover and editing, planned around the same hook-and-action discipline as a live shoot.' },
      { heading: 'AI product videos', text: 'Product stories, concept visuals and launch films that show your product in settings a physical shoot cannot easily reach.' },
      { heading: 'Explainers and voiceover-led video', text: 'Script-first explainers with AI voiceover in the language your audience speaks, plus captions and platform-ready versions.' },
      { heading: 'AI plus real footage', text: 'Hybrid productions that combine your real shoot footage with AI-generated scenes, backgrounds and transitions where they add value.' },
    ],
    useCases: ['Brands testing offers quickly', 'Product concepts before launch', 'Explainers and how-it-works videos', 'Social media ad variations', 'Campaigns needing impossible locations', 'Multilingual voiceover content'],
    process: [
      ['Start with the script', 'AI works best with a clear script and storyboard. We agree the message, scenes and voice before generation begins.'],
      ['Generate and refine visuals', 'Scenes are generated, selected and refined for consistency, so characters, products and branding stay recognisable.'],
      ['Voice, music and edit', 'Voiceover, sound design, captions and pacing turn generated clips into a finished film, not a demo reel.'],
      ['Deliver platform versions', 'You receive the main film plus cutdowns in the sizes your channels and ad platforms require.'],
    ],
    faqs: [
      ['Can AI video replace a real shoot completely?', 'Sometimes, for concepts, explainers and test campaigns. For food, people and real spaces, a camera usually builds more trust. We recommend the mix that fits your goal.'],
      ['Where are you based, and who can work with you?', 'Mediazz Hub is based in Indore, India. AI video production is delivered remotely worldwide; on-ground shoots are available across India.'],
      ['Can you use our product photos in an AI video?', 'Yes. Your product images, logo and brand colours can guide the visuals so the film still looks like your brand.'],
      ['How do I see samples?', 'Our AI portfolio section is being prepared. Message us on WhatsApp with your project type and we will share relevant samples.'],
    ],
    enquiryService: 'AI Video Production',
  },
]

export type BlogPost = {
  slug: string
  path: string
  title: string
  description: string
  category: string
  readingTime: string
  intro: string
  image?: Photo
  sections: Array<{ heading: string; paragraphs: string[]; list?: string[] }>
  relatedServicePath: string
  relatedServiceLabel: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-choose-video-production-company-in-indore',
    path: '/blog/how-to-choose-video-production-company-in-indore',
    title: 'How to Choose a Video Production Company in Indore',
    description:
      'Choosing a video production company in Indore? Check portfolio fit, planning process, deliverables and communication before you book — a practical checklist for brands.',
    category: 'Video Production',
    readingTime: '4 min read',
    intro:
      'Every production company in Indore can show you a camera. Fewer can show you a plan. The difference between a video that brings enquiries and one that just fills your feed is usually decided before the shoot — in how well the team understands your goal, plans the day and defines the final deliverables. Use this checklist before you book.',
    image: photos.cafeInterior,
    sections: [
      {
        heading: 'Start with the goal, not the gear',
        paragraphs: [
          'A good production partner asks what the video must achieve — bookings, footfall, product sales, hiring or trust — before discussing cameras and locations. If the first conversation is only about equipment and price per day, the creative thinking will probably be just as thin.',
          'Write your goal in one line before you enquire. “We need reels that bring weekend table bookings” leads to a very different shoot from “we need a film that explains our factory to distributors”, and a serious team will plan differently for each.',
        ],
      },
      {
        heading: 'Check portfolio fit, not just portfolio size',
        paragraphs: [
          'Look for work in your category or a similar one: food and hospitality, retail, manufacturing, education, clinics or D2C. Category experience matters because lighting, styling and pacing are different in each. Also check whether the portfolio is clearly labelled and current, rather than a mix of stock-looking clips with no context.',
        ],
        list: ['Work in your industry or a close one', 'Both long films and short-form reels, if you need both', 'Clean sound and captions, not just pretty frames', 'Consistent colour and branding across videos'],
      },
      {
        heading: 'Ask how the shoot day is planned',
        paragraphs: [
          'Planning is where budgets are saved. Ask whether you will get a concept, shot list and schedule before the shoot, who needs to be present, and what you must prepare — products, people, locations, permissions. A team that plans well can cover a main film, reels and photographs in one day; a team that improvises will ask for a second day.',
        ],
      },
      {
        heading: 'Define deliverables in writing',
        paragraphs: [
          'Before paying a booking token, confirm exactly what you will receive: number of videos, lengths, aspect ratios, captions, raw footage policy, revision rounds and delivery timeline. Most production disputes are not about quality — they are about deliverables nobody wrote down.',
        ],
        list: ['Number and length of final videos', 'Vertical, square and horizontal versions', 'Captions and voiceover language', 'Revision rounds included', 'Delivery date and file format'],
      },
      {
        heading: 'Judge communication like a client, not a viewer',
        paragraphs: [
          'Notice how the team replies on WhatsApp or email: Do they ask useful questions? Do they summarise your requirement back correctly? Do they explain the next step clearly? That behaviour predicts your whole project experience far better than a showreel does.',
          'Finally, prefer a team that can grow with you — photography, reels, ad films and AI content under one roof means your brand stays consistent as your content needs expand.',
        ],
      },
    ],
    relatedServicePath: '/services/video-production-in-indore',
    relatedServiceLabel: 'Video Production Company in Indore',
  },
  {
    slug: 'product-photography-checklist-for-indore-brands',
    path: '/blog/product-photography-checklist-for-indore-brands',
    title: 'Product Photography Checklist for Indore Brands',
    description:
      'A practical product photography checklist for Indore brands — shot lists, styling, backgrounds and deliverables for catalogue, ecommerce and social media photos.',
    category: 'Product Photography',
    readingTime: '4 min read',
    intro:
      'Product photography looks simple until shoot day arrives and half the range is missing, the packaging is scratched and nobody decided where the photos will be used. This checklist is how we plan product shoots in Indore so one session produces catalogue images, social content and campaign visuals without a reshoot.',
    image: photos.starterTray,
    sections: [
      {
        heading: 'Decide where every photo will be used',
        paragraphs: [
          'A marketplace listing, a website banner, a menu and an Instagram post all need different framing. List the channels first, because they decide orientation, background and how much empty space the designer will need for text. Shooting once for every channel is the single biggest saving in product photography.',
        ],
        list: ['Website and ecommerce listings', 'Marketplace requirements', 'Menu, catalogue or brochure', 'Instagram and WhatsApp creatives', 'Ads and banners with text space'],
      },
      {
        heading: 'Build a shot list per product',
        paragraphs: [
          'For each product, note the essential angles: front, detail or texture, scale in hand or in setting, packaging, and one lifestyle frame. Food brands should add a serving shot and an ingredients or process frame. A written shot list keeps the day moving and makes sure the boring but necessary catalogue angle is never skipped for the pretty one.',
        ],
      },
      {
        heading: 'Prepare products like they will be inspected',
        paragraphs: [
          'Cameras are honest. Clean packaging, remove stickers and dust, choose the best-looking units, and keep spares ready — especially for food, where the hero plate should be cooked last and photographed first. If a product has variants, line them up in order so colour and size differences are captured consistently.',
        ],
      },
      {
        heading: 'Agree the style before the first frame',
        paragraphs: [
          'Share two or three reference images you like and say what you like about them — background, light, props or mood. Decide whether props should suggest ingredients, lifestyle or nothing at all. Style agreement up front prevents the most common disappointment: technically good photos that do not look like your brand.',
        ],
      },
      {
        heading: 'Plan video while the setup exists',
        paragraphs: [
          'The lights, styling and products are already there, so adding short product reels, a pour shot, a cheese pull or an unboxing costs far less than a separate video day. Tell your photographer in advance so motion shots are in the schedule, not squeezed into the last ten minutes.',
          'When the shoot ends, confirm selection, retouching level and delivery sizes. You should receive web-ready files for listings and social media, plus higher-resolution versions for print.',
        ],
      },
    ],
    relatedServicePath: '/services/product-photography-in-indore',
    relatedServiceLabel: 'Product Photography in Indore',
  },
  {
    slug: 'ai-video-production-vs-traditional-shoot',
    path: '/blog/ai-video-production-vs-traditional-shoot',
    title: 'AI Video Production vs Traditional Shoot: Which Fits Your Brand?',
    description:
      'AI video production or a traditional shoot? Compare cost drivers, trust, speed and best use cases, and learn when a hybrid approach works best for your brand.',
    category: 'AI Video Production',
    readingTime: '4 min read',
    intro:
      'AI video is fast, flexible and increasingly convincing. A real shoot is slower to organise but carries a kind of trust AI still cannot fake — real food, real people, real spaces. The right choice depends on what your viewer needs to believe. Here is how we help brands decide.',
    sections: [
      {
        heading: 'Where AI video production wins',
        paragraphs: [
          'AI shines when the scene is imaginary, expensive or needed quickly: a product in a dream location, a concept film before launch, an explainer with voiceover in several languages, or ten ad variations to test which offer your audience responds to. It is also ideal for revisiting a campaign — new backgrounds, seasons and formats without another shoot day.',
        ],
        list: ['Concept and pre-launch films', 'Explainers and how-it-works videos', 'Ad variations for testing offers', 'Multilingual voiceover content', 'Impossible or distant locations'],
      },
      {
        heading: 'Where a traditional shoot wins',
        paragraphs: [
          'When the viewer must trust what they see — the actual dish on your menu, the real size of a room, the faces of your team, the finish of a product in hand — a camera wins. Hospitality, healthcare, education and premium retail all sell confidence, and real footage is still the fastest way to earn it.',
        ],
      },
      {
        heading: 'The hybrid approach most brands end up choosing',
        paragraphs: [
          'In practice, the strongest content often mixes both: real product and people footage, extended with AI backgrounds, transitions and scenes; a real shoot for the hero film, AI variations for weekly ad testing; AI explainers supporting a catalogue of real photography. Planning the mix from one script keeps the brand consistent across both worlds.',
        ],
      },
      {
        heading: 'Questions to ask before you decide',
        paragraphs: [
          'Ask what the viewer must believe, how fast you need the content, how often it will change, and whether the same material must work for a year or a week. Short-lived, testable, imaginary content leans AI. Long-lived, trust-building, real-world content leans camera. If the honest answer is “both”, plan a hybrid from the start instead of forcing one format to do everything.',
          'Mediazz Hub produces AI media worldwide from Indore and runs on-ground shoots across India, so our recommendation starts from your goal — not from whichever tool we happen to sell.',
        ],
      },
    ],
    relatedServicePath: '/services/ai-video-production-in-indore',
    relatedServiceLabel: 'AI Video Production in Indore',
  },
]

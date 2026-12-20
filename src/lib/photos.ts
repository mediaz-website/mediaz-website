/** Real Mediazz Hub shoot photographs (from Sanjay's Drive, optimised).
 * Category labels only — no client names or results are claimed. */
export const photos = {
  eventStage: { src: '/images/event-stage.webp', alt: 'Large event stage with lights photographed at night', label: 'Events' },
  foodPizza: { src: '/images/food-pizza.webp', alt: 'Pizza photographed from above on a clean background', label: 'Food & Cafe' },
  foodFlatlay: { src: '/images/food-flatlay.webp', alt: 'Flat-lay of cafe dishes photographed from above', label: 'Food & Cafe' },
  gingerTea: { src: '/images/ginger-tea.webp', alt: 'Minimal photograph of a cup of ginger tea', label: 'Food & Product' },
  burger: { src: '/images/burger.webp', alt: 'Burger and fries photographed from above', label: 'Food & Cafe' },
  cafeOutdoor: { src: '/images/cafe-outdoor.webp', alt: 'Outdoor cafe seating with greenery in daylight', label: 'Cafe & Interiors' },
  cafeInterior: { src: '/images/cafe-interior.webp', alt: 'Symmetric cafe interior with premium minimal styling', label: 'Cafe & Interiors' },
  stayLiving: { src: '/images/stay-living.webp', alt: 'Bright living room of a stay property', label: 'Hospitality & Stays' },
  restaurantInterior: { src: '/images/restaurant-interior.webp', alt: 'Wide restaurant interior with arched windows', label: 'Restaurant & Interiors' },
  pizzaDark: { src: '/images/pizza-dark.webp', alt: 'Pizza photographed from above on a dark background', label: 'Food & Cafe' },
  fashionRed: { src: '/images/fashion-red.webp', alt: 'Full-length fashion photograph in a red outfit', label: 'Fashion' },
  fashionProfile: { src: '/images/fashion-profile.webp', alt: 'Profile fashion photograph with jewellery detail', label: 'Fashion' },
  experiential: { src: '/images/experiential.webp', alt: 'People interacting with a large screen at an experiential setup', label: 'Experiential' },
  neonSign: { src: '/images/neon-sign.webp', alt: 'Neon restaurant sign photographed at night', label: 'Branding' },
} as const
export type Photo = (typeof photos)[keyof typeof photos]

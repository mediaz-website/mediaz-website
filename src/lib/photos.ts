/** Hospitality campaign creatives shortlisted by Sanjay (2026-12-23).
 * Category labels only — no brand names in labels or alt text. */
export const photos = {
  hummusPlatter: { src: '/images/hummus-platter.webp', alt: 'Hummus platter with dips and pita in a cafe food campaign creative', label: 'Food & Cafe' },
  starterTray: { src: '/images/starter-tray.webp', alt: 'Starter platter served on a wooden tray in a restaurant campaign creative', label: 'Food & Cafe' },
  cafeDrink: { src: '/images/cafe-drink.webp', alt: 'Iced cafe drink garnished with an orange slice', label: 'Beverages' },
  burgerHands: { src: '/images/burger-hands.webp', alt: 'Hands holding a loaded burger in a cafe campaign creative', label: 'Food & Cafe' },
  coffeeCup: { src: '/images/coffee-cup.webp', alt: 'Takeaway coffee cup with latte art on a cafe table', label: 'Beverages' },
  sandwichPlate: { src: '/images/sandwich-plate.webp', alt: 'Grilled sandwich platter in a cafe campaign creative', label: 'Food & Cafe' },
  cafeInterior: { src: '/images/cafe-interior-collage.webp', alt: 'Cafe interior views in a hospitality campaign creative', label: 'Cafe & Interiors' },
  shakeGlass: { src: '/images/shake-glass.webp', alt: 'Chocolate shake glass in a cafe campaign creative', label: 'Beverages' },
  chaiMoments: { src: '/images/chai-moments.webp', alt: 'Two cups of chai shared at a cafe table', label: 'Hospitality' },
  chaiCreative: { src: '/images/chai-creative.webp', alt: 'Playful chai-themed cafe campaign creative', label: 'Hospitality' },
  capsicumPizza: { src: '/images/capsicum-pizza.webp', alt: 'Capsicum pizza with a cheese pull in a cafe campaign creative', label: 'Food & Cafe' },
  mocktailGlass: { src: '/images/mocktail-glass.webp', alt: 'Berry mocktail glass in a restaurant campaign creative', label: 'Beverages' },
} as const
export type Photo = (typeof photos)[keyof typeof photos]

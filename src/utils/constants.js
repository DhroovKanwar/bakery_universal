export const BRAND = {
  name: 'The Gilded Oven',
  shortName: 'Gilded Oven',
  tagline: 'Small-batch bakes, baked daily.',
  phone: '+1 (555) 014-7733',
  email: 'hello@thegildedoven.com',
  address: '214 Maple & Ninth, Brookhaven, NY 11719',
  hours: 'Tue – Sun, 7:00 AM – 6:00 PM',
  instagram: '@thegildedoven',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Track Order', to: '/track-order' }

]

export const FREE_DELIVERY_THRESHOLD = 50
export const DELIVERY_FEE = 5.99
export const TAX_RATE = 0.08

/** Coupon table — will move server-side once the Laravel API is wired up. */
export const COUPONS = {
  WELCOME10: { type: 'percent', value: 10, label: '10% off your first order' },
  BAKE20: { type: 'percent', value: 20, label: '20% off orders over $60', minSubtotal: 60 },
  FREESHIP: { type: 'shipping', value: DELIVERY_FEE, label: 'Free delivery' },
}

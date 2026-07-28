import { Link } from 'react-router-dom'
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import Container from '../common/Container'
import { BRAND } from '../../utils/constants'

const SHOP_LINKS = [
  { label: 'Cakes', to: '/shop?category=cakes' },
  { label: 'Pastries', to: '/shop?category=pastries' },
  { label: 'Breads', to: '/shop?category=breads' },
  { label: 'Cookies', to: '/shop?category=cookies' },
]

const COMPANY_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Shop All', to: '/shop' },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-cream-200/85 mt-24">
      <Container className="py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-ink font-display text-lg">
                G
              </span>
              <span className="font-display text-lg text-cream-50">{BRAND.name}</span>
            </Link>
            <p className="text-sm leading-relaxed text-cream-200/70 max-w-xs">
              Small-batch cakes, pastries and breads, baked fresh every morning and finished entirely by hand.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream-50/15 text-cream-200/80 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-cream-50 font-display text-base mb-4">Shop</h4>
            <ul className="space-y-3">
              {SHOP_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-cream-200/70 hover:text-gold-light transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-cream-50 font-display text-base mb-4">Company</h4>
            <ul className="space-y-3">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-cream-200/70 hover:text-gold-light transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-cream-50 font-display text-base mb-4">Visit</h4>
            <ul className="space-y-3 text-sm text-cream-200/70">
              <li className="flex gap-2.5"><MapPin size={16} className="shrink-0 mt-0.5 text-gold-light" />{BRAND.address}</li>
              <li className="flex gap-2.5"><Phone size={16} className="shrink-0 mt-0.5 text-gold-light" />{BRAND.phone}</li>
              <li className="flex gap-2.5"><Mail size={16} className="shrink-0 mt-0.5 text-gold-light" />{BRAND.email}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-cream-50/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream-200/50">© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p className="text-xs text-cream-200/50">Baked with care, delivered with pride.</p>
        </div>
      </Container>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import Container from '../common/Container'
import { useCart } from '../../context/CartContext'
import { BRAND, NAV_LINKS } from '../../utils/constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { itemCount, openDrawer } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? 'glass-panel shadow-soft border-b border-line/70' : 'bg-transparent'
      }`}
    >
      <Container>
        <div className="flex h-[76px] items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setMobileOpen(false)}>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-gold-light font-display text-lg">
              G
            </span>
            <span className="font-display text-xl tracking-tight text-ink hidden sm:block">{BRAND.name}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-sm font-semibold tracking-wide transition-colors relative py-1 ${
                    isActive ? 'text-ink' : 'text-ink-soft hover:text-ink'
                  } after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-gold after:transition-all ${
                    isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/shop"
              aria-label="Search products"
              className="hidden sm:grid h-10 w-10 place-items-center rounded-full text-ink-soft transition-colors hover:bg-cream-200 hover:text-ink"
            >
              <Search size={19} />
            </Link>
            <button
              onClick={openDrawer}
              aria-label="Open cart"
              className="relative grid h-10 w-10 place-items-center rounded-full text-ink-soft transition-colors hover:bg-cream-200 hover:text-ink"
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-berry px-1 text-[10px] font-bold text-cream-50">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full text-ink-soft transition-colors hover:bg-cream-200 hover:text-ink md:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink/40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: 'easeInOut' }}
              className="fixed right-0 top-0 z-50 h-full w-[80%] max-w-xs bg-cream-50 shadow-lift md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between px-6 h-[76px] border-b border-line">
                <span className="font-display text-lg text-ink">Menu</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream-200"
                >
                  <X size={19} />
                </button>
              </div>
              <nav className="flex flex-col gap-1 p-6">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-3 text-base font-semibold ${
                        isActive ? 'bg-cream-200 text-ink' : 'text-ink-soft hover:bg-cream-200/70'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-auto p-6 text-xs text-ink-faint border-t border-line">
                <p>{BRAND.address}</p>
                <p className="mt-1">{BRAND.hours}</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}

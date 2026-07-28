import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShoppingBag, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import CartItem from './CartItem'
import CouponForm from './CouponForm'
import EmptyState from '../common/EmptyState'
import { formatCurrency } from '../../utils/formatCurrency'

export default function CartDrawer() {
  const { isDrawerOpen, closeDrawer, items, subtotal } = useCart()

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isDrawerOpen])

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[1px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeInOut' }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-cream-50 shadow-lift flex flex-col"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-line shrink-0">
              <h2 className="font-display text-xl text-ink">Your Bag ({items.length})</h2>
              <button
                onClick={closeDrawer}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream-200 transition-colors"
              >
                <X size={19} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <EmptyState
                  icon={<ShoppingBag size={40} strokeWidth={1.25} />}
                  title="Your bag is empty"
                  description="Add a cake, a loaf, or a box of cookies to get started."
                  actionLabel="Continue Shopping"
                  onAction={closeDrawer}
                  actionTo="/shop"
                />
              ) : (
                <div className="divide-y divide-line">
                  {items.map((item) => (
                    <CartItem key={item.key} item={item} compact />
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="shrink-0 border-t border-line p-6 space-y-4">
                <CouponForm />
                <div className="flex justify-between text-base">
                  <span className="text-ink-soft">Subtotal</span>
                  <span className="font-display text-xl text-ink">{formatCurrency(subtotal)}</span>
                </div>
                <Link to="/cart" onClick={closeDrawer} className="btn-secondary w-full">
                  View Bag
                </Link>
                <Link to="/checkout" onClick={closeDrawer} className="btn-primary w-full">
                  Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

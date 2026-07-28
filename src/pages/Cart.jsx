import { Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import Container from '../components/common/Container'
import CartItem from '../components/cart/CartItem'
import OrderSummary from '../components/cart/OrderSummary'
import CouponForm from '../components/cart/CouponForm'
import EmptyState from '../components/common/EmptyState'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items } = useCart()

  if (items.length === 0) {
    return (
      <Container className="py-16 sm:py-24">
        <EmptyState
          icon={<ShoppingBag size={44} strokeWidth={1.25} />}
          title="Your bag is empty"
          description="Looks like you haven't added anything yet. Browse our menu to find your next favourite."
          actionLabel="Start Shopping"
          actionTo="/shop"
        />
      </Container>
    )
  }

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-ink mb-6">
          <ArrowLeft size={15} /> Continue Shopping
        </Link>

        <h1 className="font-display text-3xl sm:text-4xl text-ink mb-8">Your Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-start">
          <div className="card-lux p-6">
            <div className="divide-y divide-line">
              {items.map((item) => (
                <CartItem key={item.key} item={item} />
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="card-lux p-6">
              <CouponForm />
            </div>
            <OrderSummary
              cta={
                <Link to="/checkout" className="btn-primary w-full mt-6">
                  Proceed to Checkout
                </Link>
              }
            />
          </div>
        </div>
      </Container>
    </div>
  )
}

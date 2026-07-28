import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, ShoppingBag } from 'lucide-react'
import Container from '../components/common/Container'
import EmptyState from '../components/common/EmptyState'
import ShippingForm from '../components/checkout/ShippingForm'
import DeliveryDate from '../components/checkout/DeliveryDate'
import PaymentMethod from '../components/checkout/PaymentMethod'
import OrderSummary from '../components/cart/OrderSummary'
import { useCart } from '../context/CartContext'
import { formatCurrency } from '../utils/formatCurrency'

export default function Checkout() {
  const { items, clearCart, total } = useCart()
  const navigate = useNavigate()

  const [shipping, setShipping] = useState({ fullName: '', phone: '', address: '', city: '', state: '', zip: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [deliveryDate, setDeliveryDate] = useState(null)
  const [deliverySlot, setDeliverySlot] = useState(null)
  const [payment, setPayment] = useState('card')
  const [cardValues, setCardValues] = useState({ number: '', expiry: '', cvc: '' })
  const [placing, setPlacing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')

  if (items.length === 0 && !orderPlaced) {
    return (
      <Container className="py-16 sm:py-24">
        <EmptyState
          icon={<ShoppingBag size={44} strokeWidth={1.25} />}
          title="Nothing to check out yet"
          description="Add something delicious to your bag before heading to checkout."
          actionLabel="Browse the Menu"
          actionTo="/shop"
        />
      </Container>
    )
  }

  const validate = () => {
    const next = {}
    if (!shipping.fullName.trim()) next.fullName = 'Required'
    if (!shipping.phone.trim()) next.phone = 'Required'
    if (!shipping.address.trim()) next.address = 'Required'
    if (!shipping.city.trim()) next.city = 'Required'
    if (!shipping.state.trim()) next.state = 'Required'
    if (!shipping.zip.trim()) next.zip = 'Required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handlePlaceOrder = () => {
    if (!validate()) return
    setPlacing(true)
    // Simulated order placement — this is where the Laravel order endpoint plugs in.
    setTimeout(() => {
      setOrderNumber(`GO-${Math.floor(100000 + Math.random() * 900000)}`)
      setOrderPlaced(true)
      setPlacing(false)
      clearCart()
    }, 1000)
  }

  if (orderPlaced) {
    return (
      <Container className="py-20 sm:py-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto text-center"
        >
          <div className="grid h-16 w-16 mx-auto place-items-center rounded-full bg-gold/10 text-gold-dark mb-6">
            <CheckCircle2 size={30} />
          </div>
          <h1 className="font-display text-3xl text-ink mb-3">Order confirmed</h1>
          <p className="text-ink-soft mb-1">
            Order <span className="font-semibold text-ink">{orderNumber}</span> is baking.
          </p>
          <p className="text-ink-soft mb-8">We&apos;ve sent a confirmation to your email with delivery details.</p>
          <Link to="/shop" className="btn-primary">Continue Shopping</Link>
        </motion.div>
      </Container>
    )
  }

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <h1 className="font-display text-3xl sm:text-4xl text-ink mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-start">
          <div className="space-y-6">
            <ShippingForm values={shipping} onChange={setShipping} errors={errors} />
            <DeliveryDate
              selectedDate={deliveryDate}
              onSelectDate={setDeliveryDate}
              selectedSlot={deliverySlot}
              onSelectSlot={setDeliverySlot}
            />
            <PaymentMethod
              selected={payment}
              onSelect={setPayment}
              cardValues={cardValues}
              onCardChange={setCardValues}
            />
          </div>

          <div className="lg:sticky lg:top-24">
            <OrderSummary
              cta={
                <button onClick={handlePlaceOrder} disabled={placing} className="btn-primary w-full mt-6 disabled:opacity-60">
                  {placing ? 'Placing Order…' : `Place Order — ${formatCurrency(total)}`}
                </button>
              }
            />
          </div>
        </div>
      </Container>
    </div>
  )
}

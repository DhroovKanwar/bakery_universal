import { useState } from 'react'
import { Tag, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function CouponForm() {
  const { applyCoupon, removeCoupon, couponCode, couponError, activeCoupon } = useCart()
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!value.trim()) return
    if (applyCoupon(value)) setValue('')
  }

  if (couponCode) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-gold/30 bg-gold/10 px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-gold-dark">
          <Tag size={15} />
          {couponCode} applied — {activeCoupon.label}
        </div>
        <button onClick={removeCoupon} aria-label="Remove coupon" className="text-ink-faint hover:text-berry">
          <X size={15} />
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Coupon code"
          className="input-lux flex-1"
        />
        <button type="submit" className="btn-secondary px-5 whitespace-nowrap">
          Apply
        </button>
      </div>
      {couponError && <p className="text-xs text-berry">{couponError}</p>}
      <p className="text-xs text-ink-faint">Try WELCOME10, BAKE20 or FREESHIP</p>
    </form>
  )
}

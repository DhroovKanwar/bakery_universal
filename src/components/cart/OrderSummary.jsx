import { formatCurrency } from '../../utils/formatCurrency'
import { useCart } from '../../context/CartContext'
import { FREE_DELIVERY_THRESHOLD } from '../../utils/constants'

export default function OrderSummary({ showTitle = true, cta = null }) {
  const { subtotal, discount, deliveryFee, freeShipping, tax, total, couponCode, activeCoupon } = useCart()

  return (
    <div className="card-lux p-6">
      {showTitle && <h3 className="font-display text-lg text-ink mb-5">Order Summary</h3>}

      <dl className="space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-ink-soft">Subtotal</dt>
          <dd className="font-medium text-ink">{formatCurrency(subtotal)}</dd>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-berry">
            <dt>Discount {couponCode ? `(${couponCode})` : ''}</dt>
            <dd className="font-medium">&minus;{formatCurrency(discount)}</dd>
          </div>
        )}

        <div className="flex justify-between">
          <dt className="text-ink-soft">Delivery</dt>
          <dd className="font-medium text-ink">
            {freeShipping ? <span className="text-berry">Free</span> : formatCurrency(deliveryFee)}
          </dd>
        </div>

        <div className="flex justify-between">
          <dt className="text-ink-soft">Estimated tax</dt>
          <dd className="font-medium text-ink">{formatCurrency(tax)}</dd>
        </div>
      </dl>

      {!freeShipping && subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD && (
        <p className="mt-4 text-xs text-ink-faint bg-cream-200/60 rounded-lg px-3 py-2">
          Add {formatCurrency(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery.
        </p>
      )}

      {activeCoupon?.type === 'shipping' && (
        <p className="mt-4 text-xs text-berry bg-berry/10 rounded-lg px-3 py-2">Free delivery applied with {activeCoupon.label}.</p>
      )}

      <div className="mt-5 pt-5 border-t border-line flex justify-between items-baseline">
        <span className="font-display text-base text-ink">Total</span>
        <span className="font-display text-2xl text-ink">{formatCurrency(total)}</span>
      </div>

      {cta}
    </div>
  )
}

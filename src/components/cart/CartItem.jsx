import { Trash2 } from 'lucide-react'
import QuantitySelector from '../common/QuantitySelector'
import { formatCurrency } from '../../utils/formatCurrency'
import { useCart } from '../../context/CartContext'

export default function CartItem({ item, compact = false }) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <div className={`flex gap-4 ${compact ? 'py-4' : 'py-5'}`}>
      <img
        src={item.image}
        alt={item.name}
        className={`rounded-xl object-cover shrink-0 ${compact ? 'h-20 w-20' : 'h-24 w-24 sm:h-28 sm:w-28'}`}
      />
      <div className="flex flex-1 flex-col justify-between min-w-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-semibold text-ink truncate">{item.name}</p>
            {item.weight && <p className="text-xs text-ink-faint mt-0.5">{item.weight}</p>}
          </div>
          <button
            onClick={() => removeItem(item.key)}
            aria-label={`Remove ${item.name}`}
            className="text-ink-faint hover:text-berry transition-colors shrink-0"
          >
            <Trash2 size={16} />
          </button>
        </div>
        <div className="flex items-center justify-between mt-2">
          <QuantitySelector
            size="sm"
            quantity={item.quantity}
            onChange={(q) => updateQuantity(item.key, q)}
          />
          <span className="font-semibold text-ink">{formatCurrency(item.price * item.quantity)}</span>
        </div>
      </div>
    </div>
  )
}

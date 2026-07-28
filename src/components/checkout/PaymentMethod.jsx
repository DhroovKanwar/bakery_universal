import { Banknote, CreditCard, Wallet } from 'lucide-react'

const METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'wallet', label: 'Digital Wallet', icon: Wallet },
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
]

export default function PaymentMethod({ selected, onSelect, cardValues, onCardChange }) {
  return (
    <div className="card-lux p-6 space-y-5">
      <h3 className="font-display text-lg text-ink">Payment Method</h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {METHODS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors ${
              selected === id ? 'border-gold bg-gold/10 text-ink' : 'border-line text-ink-soft hover:border-ink/30'
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>

      {selected === 'card' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <label className="block sm:col-span-2">
            <span className="block text-xs font-semibold text-ink-soft mb-1.5">Card number</span>
            <input
              className="input-lux"
              placeholder="4242 4242 4242 4242"
              value={cardValues.number}
              onChange={(e) => onCardChange({ ...cardValues, number: e.target.value })}
            />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold text-ink-soft mb-1.5">Expiry</span>
            <input
              className="input-lux"
              placeholder="MM / YY"
              value={cardValues.expiry}
              onChange={(e) => onCardChange({ ...cardValues, expiry: e.target.value })}
            />
          </label>
          <label className="block">
            <span className="block text-xs font-semibold text-ink-soft mb-1.5">CVC</span>
            <input
              className="input-lux"
              placeholder="123"
              value={cardValues.cvc}
              onChange={(e) => onCardChange({ ...cardValues, cvc: e.target.value })}
            />
          </label>
        </div>
      )}

      {selected === 'cod' && (
        <p className="text-xs text-ink-faint bg-cream-200/60 rounded-lg px-3 py-2.5">
          Pay in cash when your order arrives. Please have the exact amount ready if possible.
        </p>
      )}
    </div>
  )
}

export default function QuantitySelector({ quantity, onChange, min = 1, max = 20, size = 'md' }) {
  const dec = () => onChange(Math.max(min, quantity - 1))
  const inc = () => onChange(Math.min(max, quantity + 1))
  const dim = size === 'sm' ? 'h-8 w-8 text-sm' : 'h-11 w-11 text-base'

  return (
    <div className="inline-flex items-center rounded-full border border-line bg-cream-50 overflow-hidden">
      <button
        type="button"
        onClick={dec}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className={`${dim} grid place-items-center text-ink-soft transition-colors hover:bg-cream-200 disabled:opacity-30 disabled:hover:bg-transparent`}
      >
        &minus;
      </button>
      <span className={`min-w-[2.25rem] text-center font-semibold text-ink ${size === 'sm' ? 'text-sm' : 'text-base'}`}>
        {quantity}
      </span>
      <button
        type="button"
        onClick={inc}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className={`${dim} grid place-items-center text-ink-soft transition-colors hover:bg-cream-200 disabled:opacity-30 disabled:hover:bg-transparent`}
      >
        +
      </button>
    </div>
  )
}

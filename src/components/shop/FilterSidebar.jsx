import categories from '../../data/categories.json'

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under5', label: 'Under $5', min: 0, max: 5 },
  { id: '5to20', label: '$5 – $20', min: 5, max: 20 },
  { id: '20to40', label: '$20 – $40', min: 20, max: 40 },
  { id: 'over40', label: '$40 & above', min: 40, max: Infinity },
]

export { PRICE_RANGES }

export default function FilterSidebar({ activeCategory, onCategoryChange, activePriceId, onPriceChange, onClear }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-ink">Filters</h3>
        <button onClick={onClear} className="text-xs font-semibold text-gold-dark hover:underline">
          Clear all
        </button>
      </div>

      <div>
        <h4 className="text-sm font-bold text-ink uppercase tracking-wide mb-4">Category</h4>
        <ul className="space-y-2.5">
          <li>
            <button
              onClick={() => onCategoryChange('all')}
              className={`text-sm transition-colors ${activeCategory === 'all' ? 'text-ink font-bold' : 'text-ink-soft hover:text-ink'}`}
            >
              All Products
            </button>
          </li>
          {categories.map((cat) => (
            <li key={cat.id}>
              <button
                onClick={() => onCategoryChange(cat.id)}
                className={`text-sm transition-colors ${activeCategory === cat.id ? 'text-ink font-bold' : 'text-ink-soft hover:text-ink'}`}
              >
                {cat.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-bold text-ink uppercase tracking-wide mb-4">Price</h4>
        <ul className="space-y-2.5">
          {PRICE_RANGES.map((range) => (
            <li key={range.id}>
              <button
                onClick={() => onPriceChange(range.id)}
                className={`text-sm transition-colors ${activePriceId === range.id ? 'text-ink font-bold' : 'text-ink-soft hover:text-ink'}`}
              >
                {range.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

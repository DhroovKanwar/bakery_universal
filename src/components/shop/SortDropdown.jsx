export const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'priceLow', label: 'Price: Low to High' },
  { id: 'priceHigh', label: 'Price: High to Low' },
  { id: 'rating', label: 'Highest Rated' },
  { id: 'newest', label: 'Newest' },
]

export default function SortDropdown({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Sort products"
      className="input-lux w-auto py-2.5 pr-9 cursor-pointer"
    >
      {SORT_OPTIONS.map((opt) => (
        <option key={opt.id} value={opt.id}>
          Sort: {opt.label}
        </option>
      ))}
    </select>
  )
}

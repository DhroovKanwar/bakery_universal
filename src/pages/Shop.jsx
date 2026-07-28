import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import Container from '../components/common/Container'
import SearchBar from '../components/shop/SearchBar'
import FilterSidebar, { PRICE_RANGES } from '../components/shop/FilterSidebar'
import SortDropdown from '../components/shop/SortDropdown'
import Pagination from '../components/shop/Pagination'
import ProductGrid from '../components/product/ProductGrid'
import allProducts from '../data/products.json'

const PAGE_SIZE = 9

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(searchParams.get('q') ?? '')
  const [category, setCategory] = useState(searchParams.get('category') ?? 'all')
  const [priceId, setPriceId] = useState('all')
  const [sort, setSort] = useState('featured')
  const [page, setPage] = useState(1)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  // Simulated network latency — swap for a real fetch() against the Laravel API later.
  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(t)
  }, [search, category, priceId, sort])

  useEffect(() => {
    const params = {}
    if (search) params.q = search
    if (category !== 'all') params.category = category
    setSearchParams(params, { replace: true })
  }, [search, category, setSearchParams])

  useEffect(() => setPage(1), [search, category, priceId, sort])

  const priceRange = PRICE_RANGES.find((r) => r.id === priceId) ?? PRICE_RANGES[0]

  const filtered = useMemo(() => {
    let list = [...allProducts]

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q))
      )
    }

    if (category !== 'all') list = list.filter((p) => p.category === category)

    list = list.filter((p) => p.price >= priceRange.min && p.price <= priceRange.max)

    switch (sort) {
      case 'priceLow':
        list.sort((a, b) => a.price - b.price)
        break
      case 'priceHigh':
        list.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        list.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew))
        break
      default:
        list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured))
    }

    return list
  }, [search, category, priceRange, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const clearFilters = () => {
    setSearch('')
    setCategory('all')
    setPriceId('all')
    setSort('featured')
  }

  return (
    <div className="py-10 sm:py-14">
      <Container>
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">Full Menu</span>
          <h1 className="font-display text-3xl sm:text-4xl text-ink mt-2">Shop All Bakes</h1>
          <p className="text-ink-soft mt-2 max-w-lg">
            {filtered.length} item{filtered.length !== 1 ? 's' : ''} baked fresh and ready for same-day delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
          <aside className="hidden lg:block">
            <FilterSidebar
              activeCategory={category}
              onCategoryChange={setCategory}
              activePriceId={priceId}
              onPriceChange={setPriceId}
              onClear={clearFilters}
            />
          </aside>

          <div>
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between mb-6">
              <div className="flex-1 sm:max-w-sm">
                <SearchBar value={search} onChange={setSearch} />
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden btn-secondary py-2.5 px-4"
                >
                  <SlidersHorizontal size={15} /> Filters
                </button>
                <SortDropdown value={sort} onChange={setSort} />
              </div>
            </div>

            <ProductGrid products={pageItems} loading={loading} />

            {!loading && <Pagination page={page} totalPages={totalPages} onChange={setPage} />}
          </div>
        </div>
      </Container>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-xs bg-cream-50 shadow-lift p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <span className="font-display text-lg text-ink">Filters</span>
              <button onClick={() => setMobileFiltersOpen(false)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream-200">
                <X size={18} />
              </button>
            </div>
            <FilterSidebar
              activeCategory={category}
              onCategoryChange={(c) => { setCategory(c); setMobileFiltersOpen(false) }}
              activePriceId={priceId}
              onPriceChange={(p) => { setPriceId(p); setMobileFiltersOpen(false) }}
              onClear={clearFilters}
            />
          </div>
        </div>
      )}
    </div>
  )
}

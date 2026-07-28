import { PackageSearch } from 'lucide-react'
import ProductCard from './ProductCard'
import EmptyState from '../common/EmptyState'
import { ProductGridSkeleton } from '../common/Skeleton'

export default function ProductGrid({ products, loading = false, columns = 3 }) {
  if (loading) return <ProductGridSkeleton count={6} />

  if (!products.length) {
    return (
      <EmptyState
        icon={<PackageSearch size={40} strokeWidth={1.25} />}
        title="No products found"
        description="Try adjusting your filters or search terms to find what you're craving."
      />
    )
  }

  const colClass = columns === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'

  return (
    <div className={`grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 ${colClass} gap-4 sm:gap-6 lg:gap-7`}>
      {products.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  )
}

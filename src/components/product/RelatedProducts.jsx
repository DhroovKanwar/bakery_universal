import SectionHeading from '../common/SectionHeading'
import ProductCard from './ProductCard'

export default function RelatedProducts({ products }) {
  if (!products.length) return null

  return (
    <section className="py-16 sm:py-20 border-t border-line">
      <SectionHeading eyebrow="Pairs Well" title="You may also like" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mt-10">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  )
}

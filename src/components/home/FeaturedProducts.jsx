import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import ProductGrid from '../product/ProductGrid'
import products from '../../data/products.json'

export default function FeaturedProducts() {
  const featured = products.filter((p) => p.isFeatured).slice(0, 8)

  return (
    <section className="py-16 sm:py-24 bg-cream-200/50">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading eyebrow="Handpicked Daily" title="Today's favourites" />
          <Link to="/shop" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-berry transition-colors">
            Shop the full menu <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-10">
          <ProductGrid products={featured} columns={4} />
        </div>

        <div className="mt-10 sm:hidden flex justify-center">
          <Link to="/shop" className="btn-secondary">
            Shop the full menu
          </Link>
        </div>
      </Container>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Badge from '../common/Badge'
import StarRating from '../common/StarRating'
import { formatCurrency } from '../../utils/formatCurrency'
import { useCart } from '../../context/CartContext'

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart()
  const discountPct = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null

  const handleQuickAdd = (e) => {
    e.preventDefault()
    addItem(product, { quantity: 1 })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3), ease: 'easeOut' }}
      className="group"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden rounded-xl2 aspect-[4/5] bg-cream-200">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && <Badge variant="new">New</Badge>}
            {product.isBestSeller && <Badge variant="bestseller">Bestseller</Badge>}
            {discountPct && <Badge variant="sale">-{discountPct}%</Badge>}
          </div>

          <button
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to cart`}
            className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-cream-50 text-ink shadow-card opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-ink hover:text-cream-50"
          >
            <Plus size={18} />
          </button>
        </div>

        <div className="pt-4 space-y-1.5">
          <p className="text-xs uppercase tracking-wider text-ink-faint font-semibold">{product.category}</p>
          <h3 className="font-display text-lg text-ink leading-snug group-hover:text-berry transition-colors">
            {product.name}
          </h3>
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
          <div className="flex items-baseline gap-2 pt-0.5">
            <span className="font-semibold text-ink">{formatCurrency(product.price)}</span>
            {product.oldPrice && (
              <span className="text-sm text-ink-faint line-through">{formatCurrency(product.oldPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

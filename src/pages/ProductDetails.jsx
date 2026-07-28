import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Minus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react'
import Container from '../components/common/Container'
import StarRating from '../components/common/StarRating'
import QuantitySelector from '../components/common/QuantitySelector'
import Badge from '../components/common/Badge'
import ProductGallery from '../components/product/ProductGallery'
import RelatedProducts from '../components/product/RelatedProducts'
import { formatCurrency } from '../utils/formatCurrency'
import { useCart } from '../context/CartContext'
import allProducts from '../data/products.json'

const TABS = ['Description', 'Ingredients', 'Delivery']

export default function ProductDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()

  const product = allProducts.find((p) => p.slug === slug)

  const [weight, setWeight] = useState(product?.weights?.[0])
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('Description')
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    if (product) {
      setWeight(product.weights?.[0])
      setQuantity(1)
      setActiveTab('Description')
    }
  }, [product])

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="font-display text-2xl text-ink mb-3">We couldn&apos;t find that item</h1>
        <p className="text-ink-soft mb-6">It may have sold out or moved. Take a look at the full menu instead.</p>
        <button onClick={() => navigate('/shop')} className="btn-primary">
          Back to Shop
        </button>
      </Container>
    )
  }

  const related = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const discountPct = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null

  const handleAddToCart = () => {
    addItem(product, { weight, quantity })
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1800)
  }

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <nav className="flex items-center gap-1.5 text-xs text-ink-faint mb-8">
          <Link to="/" className="hover:text-ink">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-ink">Shop</Link>
          <ChevronRight size={12} />
          <span className="text-ink-soft capitalize">{product.category}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <ProductGallery images={product.images} name={product.name} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:pt-2"
          >
            <div className="flex items-center gap-2 mb-3">
              {product.isNew && <Badge variant="new">New</Badge>}
              {product.isBestSeller && <Badge variant="bestseller">Bestseller</Badge>}
              {discountPct && <Badge variant="sale">-{discountPct}%</Badge>}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl text-ink leading-tight">{product.name}</h1>

            <div className="mt-3">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} size="lg" />
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-3xl text-ink">{formatCurrency(product.price)}</span>
              {product.oldPrice && (
                <span className="text-lg text-ink-faint line-through">{formatCurrency(product.oldPrice)}</span>
              )}
            </div>

            <p className="mt-5 text-ink-soft leading-relaxed">{product.shortDescription}</p>

            {product.weights?.length > 0 && (
              <div className="mt-7">
                <span className="block text-xs font-bold uppercase tracking-wide text-ink-soft mb-3">
                  Size / Weight
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {product.weights.map((w) => (
                    <button
                      key={w}
                      onClick={() => setWeight(w)}
                      className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                        weight === w ? 'border-ink bg-ink text-cream-50' : 'border-line text-ink-soft hover:border-ink/40'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="btn-primary flex-1 min-w-[180px] disabled:opacity-40"
              >
                <ShoppingBag size={17} />
                {justAdded ? 'Added to Bag' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
                <Truck size={18} className="text-gold-dark shrink-0" />
                <span className="text-xs text-ink-soft">Same-day delivery on orders before 11 AM</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
                <ShieldCheck size={18} className="text-gold-dark shrink-0" />
                <span className="text-xs text-ink-soft">Freshness guaranteed or your money back</span>
              </div>
            </div>

            <div className="mt-10 border-t border-line">
              <div className="flex gap-6 border-b border-line">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 text-sm font-semibold border-b-2 -mb-px transition-colors ${
                      activeTab === tab ? 'border-gold text-ink' : 'border-transparent text-ink-faint hover:text-ink-soft'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="py-6 text-sm text-ink-soft leading-relaxed">
                {activeTab === 'Description' && <p>{product.description}</p>}
                {activeTab === 'Ingredients' && (
                  <div className="flex flex-wrap gap-2">
                    {product.ingredients.map((ing) => (
                      <span key={ing} className="rounded-full bg-cream-200 px-3 py-1.5 text-xs font-medium text-ink-soft">
                        {ing}
                      </span>
                    ))}
                  </div>
                )}
                {activeTab === 'Delivery' && (
                  <div className="flex items-start gap-2.5">
                    <Minus size={14} className="mt-1 shrink-0" />
                    <p>
                      Delivered fresh within our local zone same-day for orders placed before 11 AM. Nationwide
                      shipping available at checkout for select shelf-stable items.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <RelatedProducts products={related} />
      </Container>
    </div>
  )
}

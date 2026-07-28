import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import categories from '../../data/categories.json'

export default function Categories() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <SectionHeading eyebrow="Our Menu" title="Shop by category" />
          <Link to="/shop" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-berry transition-colors">
            View all products <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <Link
                to={`/shop?category=${cat.id}`}
                className="group relative block aspect-[4/5] sm:aspect-square overflow-hidden rounded-xl2"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-xl sm:text-2xl text-cream-50">{cat.name}</h3>
                  <p className="text-xs text-cream-200/80 mt-1 hidden sm:block">{cat.description}</p>
                </div>
                <span className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-cream-50/90 text-ink opacity-0 -translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star } from 'lucide-react'
import Container from '../common/Container'
import Squiggle from '../common/Squiggle'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-8 sm:pt-12 pb-16 sm:pb-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-cream-200 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-ink-soft">
              <Star size={12} className="fill-gold text-gold" /> Rated 4.9 by 2,300+ locals
            </span>

            <h1 className="mt-6 font-display text-[2.75rem] sm:text-6xl lg:text-[3.4rem] leading-[1.05] text-ink">
              Baked slow.
              <br />
              <span className="italic text-berry">Piped by hand.</span>
              <br />
              Gone by noon.
            </h1>

            <Squiggle className="mt-5" />

            <p className="mt-6 text-base sm:text-lg text-ink-soft leading-relaxed max-w-md">
              Small-batch cakes, laminated pastries and naturally leavened bread — made from scratch every morning
              in our Brookhaven kitchen, and on your table by lunch.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/shop" className="btn-primary">
                Order Now <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn-secondary">
                Our Story
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {['1544005313-94ddf0286df2', '1507003211169-0a1dd7228f2d', '1580489944761-15a19d654956'].map((id) => (
                  <img
                    key={id}
                    src={`https://images.unsplash.com/photo-${id}?w=100&q=80`}
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-cream-50 object-cover"
                  />
                ))}
              </div>
              <p className="text-sm text-ink-soft">
                <span className="font-bold text-ink">1,200+</span> orders delivered this month
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-xl3 overflow-hidden shadow-lift">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&q=80"
                alt="Layered chocolate celebration cake"
                className="h-full w-full object-cover"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute -left-6 bottom-8 hidden sm:block glass-panel rounded-xl2 shadow-glass border border-line/60 px-5 py-4 max-w-[200px]"
            >
              <p className="font-display text-xl text-ink">100% Fresh</p>
              <p className="text-xs text-ink-soft mt-1">Baked to order, never frozen, delivered same-day.</p>
            </motion.div>

            <div className="absolute -right-4 -top-4 hidden lg:grid h-24 w-24 place-items-center rounded-full bg-gold text-ink text-center shadow-card rotate-6">
              <span className="font-display text-sm leading-tight">
                Since
                <br />
                2011
              </span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

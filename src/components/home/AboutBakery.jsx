import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

export default function AboutBakery() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80"
              alt="Baker kneading dough"
              className="rounded-xl2 object-cover aspect-[3/4] mt-8"
            />
            <img
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700&q=80"
              alt="Fresh sourdough loaves"
              className="rounded-xl2 object-cover aspect-[3/4]"
            />
          </motion.div>

          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="A neighbourhood kitchen, since 2011"
              description="What began as a single oven in a rented storefront is now a team of fourteen bakers who still start their mornings at 4 AM, the same way our founder Elena did on day one. We\u2019ve grown, but the recipes — and the hand-piping — never changed."
            />
            <div className="mt-8 grid grid-cols-3 gap-6 max-w-sm">
              <Stat value="13+" label="Years baking" />
              <Stat value="40k+" label="Orders served" />
              <Stat value="14" label="Bakers on team" />
            </div>
            <Link to="/about" className="btn-secondary mt-9">
              Read Our Full Story <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-display text-2xl sm:text-3xl text-ink">{value}</p>
      <p className="text-xs text-ink-soft mt-1">{label}</p>
    </div>
  )
}

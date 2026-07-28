import { motion } from 'framer-motion'
import { Leaf, Clock, Truck, HeartHandshake } from 'lucide-react'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

const POINTS = [
  {
    icon: Leaf,
    title: 'Real Ingredients',
    description: 'Cultured European butter, single-origin cocoa, and flour milled within 200 miles of our kitchen.',
  },
  {
    icon: Clock,
    title: 'Baked Fresh Daily',
    description: 'Nothing sits overnight. Whatever isn\u2019t sold by close is donated, never re-sold the next day.',
  },
  {
    icon: Truck,
    title: 'Same-Day Delivery',
    description: 'Order before 11 AM and it\u2019s on your doorstep by evening, packed to survive the trip intact.',
  },
  {
    icon: HeartHandshake,
    title: 'Made By Hand',
    description: 'Every cake is piped, every loaf is scored, and every box is packed by a person, not a machine.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Why The Gilded Oven" title="Baking, the slow way" align="center" />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {POINTS.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-lux p-7 text-center flex flex-col items-center hover:shadow-card hover:-translate-y-1"
            >
              <div className="grid h-14 w-14 place-items-center rounded-full bg-gold/10 text-gold-dark mb-5">
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-lg text-ink mb-2">{title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

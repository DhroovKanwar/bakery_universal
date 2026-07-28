import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import StarRating from '../common/StarRating'
import testimonials from '../../data/testimonials.json'

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-ink text-cream-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-grain" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Kind Words"
          title="Loved by our neighbours"
          align="center"
          light
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-xl2 bg-cream-50/[0.06] border border-cream-50/10 p-6 flex flex-col"
            >
              <Quote size={22} className="text-gold-light mb-4" />
              <p className="text-sm leading-relaxed text-cream-200/85 flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-cream-50">{t.name}</p>
                  <p className="text-xs text-cream-200/60">{t.role}</p>
                </div>
              </div>
              <div className="mt-3">
                <StarRating rating={t.rating} light />
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

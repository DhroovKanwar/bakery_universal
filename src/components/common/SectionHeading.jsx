import { motion } from 'framer-motion'
import Squiggle from './Squiggle'

/**
 * eyebrow: short label above the heading (e.g. "Our Menu")
 * title: the display heading — can include a <span> for accent styling
 * align: 'left' | 'center'
 */
export default function SectionHeading({ eyebrow, title, description, align = 'left', light = false }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col gap-4 max-w-2xl ${alignment}`}
    >
      {eyebrow && (
        <span className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-gold-light' : 'text-gold-dark'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] font-medium ${light ? 'text-cream-50' : 'text-ink'}`}>
        {title}
      </h2>
      <Squiggle color={light ? '#E3B968' : '#C68A2E'} />
      {description && (
        <p className={`text-base leading-relaxed ${light ? 'text-cream-200/80' : 'text-ink-soft'}`}>{description}</p>
      )}
    </motion.div>
  )
}

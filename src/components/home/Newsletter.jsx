import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, CheckCircle2 } from 'lucide-react'
import Container from '../common/Container'
import Squiggle from '../common/Squiggle'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    // Static demo behaviour — a Laravel endpoint will replace this.
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-xl3 bg-berry px-6 sm:px-16 py-14 sm:py-16 text-center"
        >
          <div className="absolute inset-0 opacity-[0.07] bg-grain" />
          <div className="relative flex flex-col items-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-cream-50/10 text-gold-light mb-6">
              <Mail size={22} />
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-cream-50 max-w-lg">
              Get first dibs on seasonal bakes
            </h2>
            <Squiggle className="mt-4" color="#E3B968" />
            <p className="mt-5 text-sm sm:text-base text-cream-200/80 max-w-md">
              One email a week — new flavours, limited drops, and a standing 10% off your first order.
            </p>

            {submitted ? (
              <div className="mt-8 flex items-center gap-2 text-cream-50 font-semibold">
                <CheckCircle2 size={18} className="text-gold-light" /> You&apos;re on the list — check your inbox.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-md">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 rounded-full border border-cream-50/20 bg-cream-50/10 px-5 py-3 text-sm text-cream-50 placeholder:text-cream-200/50 focus:outline-none focus:ring-2 focus:ring-gold-light/40"
                />
                <button type="submit" className="btn-gold">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

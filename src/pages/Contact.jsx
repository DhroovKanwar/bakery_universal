import { useState } from 'react'
import { motion } from 'framer-motion'
import { Clock, Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react'
import Container from '../components/common/Container'
import { BRAND } from '../utils/constants'

const INFO = [
  { icon: MapPin, label: 'Visit Us', value: BRAND.address },
  { icon: Phone, label: 'Call Us', value: BRAND.phone },
  { icon: Mail, label: 'Email Us', value: BRAND.email },
  { icon: Clock, label: 'Opening Hours', value: BRAND.hours },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Required'
    if (!form.email.trim()) next.email = 'Required'
    if (!form.message.trim()) next.message = 'Required'
    setErrors(next)
    if (Object.keys(next).length) return
    // Static demo behaviour — a Laravel /contact endpoint will replace this.
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="py-14 sm:py-20">
      <Container>
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">Get In Touch</span>
          <h1 className="font-display text-4xl sm:text-5xl text-ink mt-3">We&apos;d love to hear from you</h1>
          <p className="mt-4 text-ink-soft">
            Custom cake enquiries, catering requests, or just want to tell us about the last loaf you had — reach
            out below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 items-start">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INFO.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card-lux p-6">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gold/10 text-gold-dark mb-4">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wide text-ink-faint mb-1">{label}</p>
                <p className="text-sm text-ink font-medium">{value}</p>
              </div>
            ))}
            <div className="sm:col-span-2 card-lux overflow-hidden aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&q=80"
                alt="Storefront of The Gilded Oven"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="card-lux p-7 sm:p-8"
          >
            {sent ? (
              <div className="flex flex-col items-center text-center py-10">
                <CheckCircle2 size={36} className="text-gold-dark mb-4" />
                <h3 className="font-display text-xl text-ink mb-2">Message sent</h3>
                <p className="text-sm text-ink-soft">We usually reply within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="block text-xs font-semibold text-ink-soft mb-1.5">Your name</span>
                    <input className="input-lux" value={form.name} onChange={set('name')} placeholder="Jamie Rivera" />
                    {errors.name && <span className="block text-xs text-berry mt-1">{errors.name}</span>}
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-ink-soft mb-1.5">Email address</span>
                    <input className="input-lux" value={form.email} onChange={set('email')} placeholder="you@example.com" />
                    {errors.email && <span className="block text-xs text-berry mt-1">{errors.email}</span>}
                  </label>
                </div>
                <label className="block">
                  <span className="block text-xs font-semibold text-ink-soft mb-1.5">Message</span>
                  <textarea
                    className="input-lux resize-none"
                    rows={6}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="Tell us about your order or question…"
                  />
                  {errors.message && <span className="block text-xs text-berry mt-1">{errors.message}</span>}
                </label>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  Send Message <Send size={15} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </div>
  )
}

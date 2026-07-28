import { motion } from 'framer-motion'
import { Award, Leaf, Users } from 'lucide-react'
import Container from '../components/common/Container'
import SectionHeading from '../components/common/SectionHeading'
import Newsletter from '../components/home/Newsletter'

const TEAM = [
  { name: 'Elena Marchetti', role: 'Founder & Head Baker', image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=500&q=80' },
  { name: 'Owen Baptiste', role: 'Pastry Chef', image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=500&q=80' },
  { name: 'Sana Iqbal', role: 'Head of Bread', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=500&q=80' },
  { name: 'Théo Laurent', role: 'Cake Decorator', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&q=80' },
]

const VALUES = [
  { icon: Leaf, title: 'Honest Ingredients', text: 'We name every supplier on our wall. No shortcuts, no substitutes.' },
  { icon: Users, title: 'Community First', text: 'A portion of every celebration cake funds our neighbourhood baking classes.' },
  { icon: Award, title: 'Craft Over Speed', text: 'Some doughs take three days. We\u2019ve never rushed one to save time.' },
]

export default function About() {
  return (
    <div>
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">Our Story</span>
              <h1 className="font-display text-4xl sm:text-5xl text-ink mt-3 leading-[1.1]">
                One oven, one street corner, thirteen years ago.
              </h1>
              <p className="mt-6 text-ink-soft leading-relaxed">
                The Gilded Oven started in 2011 when Elena Marchetti left a corporate kitchen to bake the bread
                she grew up eating in her grandmother&apos;s village. She rented a 400-square-foot storefront on
                Maple Street, installed one deck oven, and opened at 6 AM with twelve loaves. By 9 AM, all twelve
                were gone.
              </p>
              <p className="mt-4 text-ink-soft leading-relaxed">
                Thirteen years on, we&apos;re a team of fourteen bakers working out of a kitchen four times the
                size — but the starter in our walk-in is the same one Elena fed on day one, and every cake that
                leaves this building is still piped by hand.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-xl3 overflow-hidden shadow-lift aspect-[4/5]"
            >
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1000&q=80"
                alt="Baker at work in The Gilded Oven kitchen"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-cream-200/50">
        <Container>
          <SectionHeading eyebrow="What We Stand For" title="Our values" align="center" />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-lux p-7"
              >
                <div className="grid h-12 w-12 place-items-center rounded-full bg-gold/10 text-gold-dark mb-5">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-lg text-ink mb-2">{title}</h3>
                <p className="text-sm text-ink-soft leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Meet The Bakers" title="The hands behind the ovens" align="center" />
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-center"
              >
                <div className="aspect-square rounded-xl2 overflow-hidden mb-4">
                  <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
                </div>
                <h3 className="font-display text-base text-ink">{member.name}</h3>
                <p className="text-xs text-ink-soft mt-0.5">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </div>
  )
}

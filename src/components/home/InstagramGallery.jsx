import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import { BRAND } from '../../utils/constants'
import instagram from '../../data/instagram.json'

export default function InstagramGallery() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Follow Along"
          title={`${BRAND.instagram} on Instagram`}
          align="center"
        />

        <div className="mt-10 grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {instagram.map((post, i) => (
            <motion.a
              key={post.id}
              href={post.link}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <img
                src={post.image}
                alt="Instagram post from The Gilded Oven"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink/0 grid place-items-center transition-colors duration-300 group-hover:bg-ink/40">
                <Instagram size={20} className="text-cream-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  )
}

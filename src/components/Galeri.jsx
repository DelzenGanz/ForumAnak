import { motion } from 'framer-motion'
import WaveDivider from './WaveDivider'
import { DoodleStar, DoodleSparkle } from './Doodles'

const images = [
  { color: 'FF6B35', rotate: 'rotate-2', text: 'Forum+Anak+1' },
  { color: '4ECDC4', rotate: '-rotate-1', text: 'Forum+Anak+2' },
  { color: 'FF8ED4', rotate: 'rotate-1', text: 'Forum+Anak+3' },
  { color: 'FFE66D', rotate: '-rotate-2', text: 'Forum+Anak+4' },
  { color: 'FF6B35', rotate: 'rotate-1', text: 'Forum+Anak+5' },
  { color: '4ECDC4', rotate: '-rotate-1', text: 'Forum+Anak+6' },
]

const Galeri = () => (
  <section id="galeri">
    <WaveDivider color="var(--color-bg)" />
    <div className="bg-bg relative py-16 sm:py-24 overflow-hidden">
      <DoodleStar className="top-10 left-10 hidden sm:block" color="var(--color-tertiary)" size={32} />
      <DoodleSparkle className="bottom-16 right-12 hidden sm:block" color="var(--color-secondary)" size={26} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-dark">
            Momen Seru Kami
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.08, duration: 0.5, type: 'spring', stiffness: 120 }}
              whileHover={{ rotate: 0, scale: 1.05 }}
              className={`${img.rotate} cursor-pointer transition-shadow`}
            >
              <img
                src={`https://placehold.co/400x300/${img.color}/FFFFFF?text=${img.text}`}
                alt={`Kegiatan Forum Anak ${i + 1}`}
                className="w-full h-auto rounded-2xl shadow-[4px_4px_0px_rgba(0,0,0,0.08)] border border-border"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default Galeri

import { motion } from 'framer-motion'
import { suaraAnak } from '../data/suaraAnak'

const cardVariant = {
  hidden: { opacity: 0, y: 40, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.5, type: 'spring', stiffness: 100 },
  }),
}

const SuaraAnak = () => (
  <section className="relative">
    {/* Gradient background */}
    <div className="bg-gradient-to-br from-primary to-primary-hover py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Suara Anak Indonesia 2024
          </h2>
          <p className="font-body text-white/80 text-base sm:text-lg max-w-lg mx-auto">
            Lima isu utama yang disuarakan Forum Anak Nasional kepada Presiden RI
          </p>
        </motion.div>

        {/* Desktop grid / Mobile horizontal scroll */}
        <div className="flex gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-5 sm:overflow-visible sm:pb-0 snap-x snap-mandatory">
          {suaraAnak.map((isu, i) => (
            <motion.div
              key={isu.title}
              custom={i}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="min-w-[200px] sm:min-w-0 snap-center bg-white/15 backdrop-blur-sm rounded-2xl p-5 border border-white/20 text-center flex-shrink-0"
            >
              <span className="text-3xl block mb-3">{isu.emoji}</span>
              <h3 className="font-heading text-sm font-bold text-white mb-1">
                {isu.title}
              </h3>
              <p className="font-body text-xs text-white/75 leading-relaxed">
                {isu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default SuaraAnak

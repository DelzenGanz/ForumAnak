import { motion } from 'framer-motion'
import { struktur } from '../data/struktur'
import WaveDivider from './WaveDivider'
import { DoodleArrow } from './Doodles'

const colorMap = {
  primary: { bg: 'bg-primary', text: 'text-white' },
  secondary: { bg: 'bg-secondary', text: 'text-white' },
  tertiary: { bg: 'bg-tertiary', text: 'text-dark' },
  quaternary: { bg: 'bg-quaternary', text: 'text-white' },
}

const nodeVariant = {
  hidden: { opacity: 0, scale: 0.7, y: 30 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.5, type: 'spring', stiffness: 120 },
  }),
}

const Struktur = () => (
  <section id="struktur">
    <WaveDivider color="var(--color-surface-teal)" />
    <div className="bg-surface-teal relative py-16 sm:py-24 overflow-hidden">
      <DoodleArrow className="top-16 right-16 hidden sm:block rotate-90" color="var(--color-secondary)" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="block font-heading text-xs uppercase tracking-widest text-secondary font-bold mb-3">
            Struktur
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-dark">
            Dari Kota Sampai RT
          </h2>
        </motion.div>

        {/* Hierarchy */}
        <div className="flex flex-col items-center gap-2 max-w-lg mx-auto">
          {struktur.map((item, i) => (
            <div key={item.level} className="flex flex-col items-center w-full">
              <motion.div
                custom={i}
                variants={nodeVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                className={`${colorMap[item.color].bg} ${colorMap[item.color].text} rounded-full px-8 py-4 text-center shadow-lg w-full max-w-sm`}
              >
                <span className="font-heading font-extrabold text-base sm:text-lg block">
                  {item.level}
                </span>
                <span className="font-body text-sm opacity-80">
                  {item.count}
                </span>
              </motion.div>

              {i < struktur.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 + 0.3, duration: 0.3 }}
                  className="w-0.5 h-8 border-l-2 border-dashed border-muted/40 origin-top"
                />
              )}
            </div>
          ))}
        </div>

        <motion.p
          className="text-center font-body text-muted text-sm mt-10 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          Di bawah naungan DP3A Kota Semarang (Dinas Pemberdayaan Perempuan dan Perlindungan Anak)
        </motion.p>
      </div>
    </div>
  </section>
)

export default Struktur

import { motion } from 'framer-motion'
import { programs } from '../data/programs'
import WaveDivider from './WaveDivider'
import { DoodleWave, DoodleSparkle } from './Doodles'

const rotations = ['rotate-1', '-rotate-1', 'rotate-2', '-rotate-2', 'rotate-1']
const shadows = [
  'shadow-[4px_4px_0px_rgba(0,0,0,0.08)]',
  'shadow-[5px_5px_0px_var(--color-secondary)]',
  'shadow-[4px_4px_0px_rgba(0,0,0,0.08)]',
  'shadow-[5px_5px_0px_var(--color-tertiary)]',
  'shadow-[4px_4px_0px_rgba(0,0,0,0.08)]',
]

const cardVariant = {
  hidden: { opacity: 0, scale: 0.8, rotate: -5 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    rotate: i % 2 === 0 ? (i % 4 === 0 ? 1 : 2) : (i % 3 === 0 ? -2 : -1),
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      type: 'spring',
      stiffness: 120,
    },
  }),
}

const Program = () => (
  <section id="program">
    <WaveDivider color="var(--color-bg)" />
    <div className="bg-bg relative py-16 sm:py-24 overflow-hidden">
      <DoodleWave className="top-16 left-6 hidden sm:block" />
      <DoodleSparkle className="bottom-24 right-10 hidden sm:block" size={28} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="block font-heading text-xs uppercase tracking-widest text-secondary font-bold mb-3">
            Program Kami
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-dark mb-3">
            Kegiatan Seru Forum Anak
          </h2>
          <p className="font-body text-muted text-base sm:text-lg max-w-md mx-auto">
            Dari diskusi sampai aksi nyata — ini yang kami lakukan!
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              custom={i}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className={`bg-surface rounded-2xl p-6 border border-border ${shadows[i]} ${i === 0 || i === 3 ? 'tape' : ''} ${i === 4 ? 'sm:col-span-2 sm:max-w-md sm:mx-auto' : ''}`}
            >
              <span className="text-4xl block mb-3">{program.emoji}</span>
              <h3 className="font-heading text-lg font-bold text-dark">
                {program.title}
              </h3>
              {program.subtitle && (
                <span className="font-body text-sm text-muted block mb-2">
                  {program.subtitle}
                </span>
              )}
              <p className="font-body text-muted leading-relaxed text-sm">
                {program.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default Program

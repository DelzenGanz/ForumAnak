import { motion } from 'framer-motion'
import WaveDivider from './WaveDivider'
import { DoodleStar, DoodleCircle } from './Doodles'

const cards = [
  {
    title: 'Wadah Partisipasi',
    text: 'Forum Anak Kota Semarang adalah organisasi anak yang dibentuk Pemerintah Kota Semarang untuk mempromosikan partisipasi anak dalam pembangunan kota. Dibentuk sejak tahun 2009, forum ini menjadi jembatan antara anak-anak dan pengambil kebijakan.',
    rotate: 'rotate-1',
    tape: true,
  },
  {
    title: 'Pelopor & Pelapor (2P)',
    text: 'Setiap anggota Forum Anak berperan sebagai Pelopor — menjadi agen perubahan yang mengajak teman-temannya berkegiatan positif, dan Pelapor — menyampaikan aspirasi dan melaporkan permasalahan anak ke pemerintah.',
    rotate: '-rotate-1',
    tape: false,
  },
  {
    title: 'Kota Layak Anak',
    text: 'Semarang berkomitmen sebagai Kota Layak Anak. Forum Anak menjadi salah satu indikator utama pemenuhan hak partisipasi anak, memastikan suara anak-anak terwakili dalam proses pembangunan kota.',
    rotate: 'rotate-2',
    tape: true,
    tapeRight: true,
  },
]

const cardVariant = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, type: 'spring', stiffness: 80 },
  }),
}

const Tentang = () => (
  <section id="tentang">
    <WaveDivider color="var(--color-surface-alt)" />
    <div className="bg-surface-alt relative py-16 sm:py-24 overflow-hidden">
      {/* Doodle accents */}
      <DoodleStar className="top-12 right-12 hidden sm:block" size={36} />
      <DoodleCircle className="bottom-20 left-8 hidden sm:block" size={32} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-5 gap-8 md:gap-12">
          {/* Left sticky headline */}
          <div className="md:col-span-2 md:sticky md:top-28 md:self-start">
            <motion.span
              className="block font-heading text-xs uppercase tracking-widest text-secondary font-bold mb-3"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Tentang Kami
            </motion.span>
            <motion.h2
              className="font-heading text-3xl sm:text-4xl font-extrabold text-dark"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Apa itu Forum Anak?
            </motion.h2>
          </div>

          {/* Right scrolling cards */}
          <div className="md:col-span-3 flex flex-col gap-6">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                custom={i}
                variants={cardVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className={`bg-surface rounded-2xl p-6 border border-border shadow-[4px_4px_0px_rgba(0,0,0,0.08)] ${card.rotate} ${card.tape ? (card.tapeRight ? 'tape tape-right' : 'tape') : ''}`}
              >
                <h3 className="font-heading text-lg font-bold text-dark mb-2">{card.title}</h3>
                <p className="font-body text-muted leading-relaxed">{card.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default Tentang

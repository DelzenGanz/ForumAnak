import { motion } from 'framer-motion'
import { DoodleStar, DoodleCircle, DoodleSparkle } from './Doodles'

const CTA = () => (
  <section id="gabung">
    <div className="bg-surface-alt relative py-16 sm:py-24 overflow-hidden">
      {/* Decorative doodles */}
      <DoodleStar className="top-12 left-12" color="var(--color-primary)" size={38} />
      <DoodleCircle className="top-20 right-16" color="var(--color-secondary)" size={34} />
      <DoodleSparkle className="bottom-16 left-1/4" color="var(--color-quaternary)" size={30} />
      <DoodleStar className="bottom-12 right-1/4" color="var(--color-tertiary)" size={28} />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.h2
          className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark mb-4"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: 'spring' }}
        >
          Yuk, Gabung Forum Anak!
        </motion.h2>

        <motion.p
          className="font-body text-muted text-base sm:text-lg mb-8 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          Terbuka untuk semua anak-anak dan remaja di Kota Semarang. Mari berpartisipasi dalam membangun kota yang lebih baik!
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <a
            href="https://wa.me/6285701253618"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white font-heading font-bold text-base px-8 py-4 rounded-full shadow-lg hover:bg-primary-hover hover:scale-105 transition-all no-underline"
          >
            Hubungi Kami via WhatsApp
          </a>
        </motion.div>

        <motion.div
          className="mt-6 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <a
            href="https://instagram.com/forumanaksemarang"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-muted hover:text-primary transition-colors no-underline text-sm"
          >
            Follow Instagram Kami → @forumanaksemarang
          </a>

          {/* Social icons */}
          <div className="flex gap-4 mt-2">
            {/* Instagram */}
            <a
              href="https://instagram.com/forumanaksemarang"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-dark/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-dark"
              aria-label="Instagram"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
            {/* TikTok */}
            <a
              href="https://tiktok.com/@forumanaksemarang"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-dark/10 flex items-center justify-center hover:bg-dark hover:text-white transition-colors text-dark"
              aria-label="TikTok"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.87a8.16 8.16 0 004.76 1.52V6.94a4.85 4.85 0 01-1-.25z" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
)

export default CTA

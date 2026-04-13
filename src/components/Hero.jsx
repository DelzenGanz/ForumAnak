import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import HeroIllustration from './HeroIllustration'

const CountUp = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1500
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, type: 'spring', stiffness: 100 } },
}

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden bg-bg">
    {/* Decorative blobs */}
    <div className="absolute top-20 left-[-100px] w-80 h-80 rounded-full bg-primary opacity-[0.08] blur-[80px]" />
    <div className="absolute top-40 right-[-60px] w-72 h-72 rounded-full bg-secondary opacity-[0.10] blur-[70px]" />
    <div className="absolute bottom-20 left-1/3 w-60 h-60 rounded-full bg-tertiary opacity-[0.12] blur-[60px]" />

    <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Text content */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="text-left"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-block bg-tertiary text-dark font-heading text-xs uppercase tracking-widest font-bold px-4 py-1.5 rounded-full mb-6">
              ✨ Wadah Partisipasi Anak Kota Semarang
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4"
          >
            <span className="text-dark">Suara Anak,</span>
            <br />
            <span className="text-primary">Masa Depan Kota</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-body text-muted text-base sm:text-lg max-w-md mb-8 leading-relaxed"
          >
            Forum Anak Kota Semarang adalah rumah untuk bercerita, bermain, beraksi, dan berkreasi — menjembatani suara anak-anak dengan pemerintah kota sejak 2009.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 mb-8">
            <a
              href="#gabung"
              className="bg-primary text-white font-heading font-bold text-sm sm:text-base px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform no-underline"
            >
              Gabung Sekarang
            </a>
            <a
              href="#tentang"
              className="border-2 border-dark text-dark font-heading font-bold text-sm sm:text-base px-6 py-3 rounded-full hover:bg-dark hover:text-white transition-colors no-underline"
            >
              Kenali Kami ↓
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex gap-6 sm:gap-8">
            <div>
              <span className="font-heading font-bold text-primary text-xl">
                <CountUp target={16} />
              </span>
              <span className="font-body text-sm text-muted ml-1">Kecamatan</span>
            </div>
            <div>
              <span className="font-heading font-bold text-primary text-xl">
                <CountUp target={177} />
              </span>
              <span className="font-body text-sm text-muted ml-1">Kelurahan</span>
            </div>
            <div>
              <span className="font-heading font-bold text-primary text-xl">Sejak </span>
              <span className="font-heading font-bold text-primary text-xl">
                <CountUp target={2009} />
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Illustration */}
        <div className="order-first md:order-last">
          <HeroIllustration />
        </div>
      </div>
    </div>
  </section>
)

export default Hero

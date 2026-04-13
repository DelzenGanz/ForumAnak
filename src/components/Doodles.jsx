import { motion } from 'framer-motion'

const drawVariant = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 1.5, ease: 'easeInOut' },
  },
}

export const DoodleStar = ({ className = '', color = 'var(--color-primary)', size = 40 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    className={`absolute ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-50px' }}
  >
    <motion.path
      d="M20 2 L24 15 L38 15 L27 23 L31 37 L20 29 L9 37 L13 23 L2 15 L16 15 Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      variants={drawVariant}
    />
  </motion.svg>
)

export const DoodleCircle = ({ className = '', color = 'var(--color-secondary)', size = 36 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    className={`absolute ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-50px' }}
  >
    <motion.circle
      cx="18"
      cy="18"
      r="15"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
      strokeDasharray="0 1"
      variants={drawVariant}
    />
  </motion.svg>
)

export const DoodleArrow = ({ className = '', color = 'var(--color-primary)', size = 44 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 44 44"
    fill="none"
    className={`absolute ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-50px' }}
  >
    <motion.path
      d="M6 22 C14 22 22 22 36 22 M28 14 L36 22 L28 30"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      variants={drawVariant}
    />
  </motion.svg>
)

export const DoodleWave = ({ className = '', color = 'var(--color-tertiary)', size = 60 }) => (
  <motion.svg
    width={size}
    height={size * 0.4}
    viewBox="0 0 60 24"
    fill="none"
    className={`absolute ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-50px' }}
  >
    <motion.path
      d="M2 12 C8 4, 14 20, 20 12 C26 4, 32 20, 38 12 C44 4, 50 20, 58 12"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
      variants={drawVariant}
    />
  </motion.svg>
)

export const DoodleSparkle = ({ className = '', color = 'var(--color-quaternary)', size = 30 }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 30 30"
    fill="none"
    className={`absolute ${className}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-50px' }}
  >
    <motion.path
      d="M15 2 L15 28 M2 15 L28 15 M5 5 L25 25 M25 5 L5 25"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
      variants={drawVariant}
    />
  </motion.svg>
)

import { motion } from 'framer-motion'

const HeroIllustration = () => (
  <motion.svg
    viewBox="0 0 500 400"
    className="w-full max-w-lg mx-auto"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.6, type: 'spring', stiffness: 100 }}
  >
    {/* Ground / grass area */}
    <ellipse cx="250" cy="370" rx="220" ry="25" fill="#4ECDC4" opacity="0.2" />

    {/* Background circle - community */}
    <circle cx="250" cy="200" r="140" fill="#FFE66D" opacity="0.15" />
    <circle cx="250" cy="200" r="100" fill="#4ECDC4" opacity="0.1" />

    {/* Child 1 - left, raising hand */}
    <g>
      <circle cx="120" cy="220" r="22" fill="#FF6B35" /> {/* head */}
      <rect x="108" y="242" width="24" height="50" rx="12" fill="#FF6B35" /> {/* body */}
      <rect x="95" y="292" width="14" height="35" rx="7" fill="#FF6B35" /> {/* left leg */}
      <rect x="121" y="292" width="14" height="35" rx="7" fill="#FF6B35" /> {/* right leg */}
      {/* Raised hand */}
      <rect x="90" y="190" width="12" height="52" rx="6" fill="#FF6B35" transform="rotate(-15 96 216)" />
      <circle cx="88" cy="188" r="8" fill="#FF6B35" /> {/* hand */}
    </g>

    {/* Child 2 - center-left */}
    <g>
      <circle cx="190" cy="200" r="24" fill="#4ECDC4" />
      <rect x="176" y="224" width="28" height="55" rx="14" fill="#4ECDC4" />
      <rect x="170" y="279" width="14" height="38" rx="7" fill="#4ECDC4" />
      <rect x="194" y="279" width="14" height="38" rx="7" fill="#4ECDC4" />
      {/* Arms out */}
      <rect x="156" y="232" width="12" height="40" rx="6" fill="#4ECDC4" transform="rotate(20 162 252)" />
      <rect x="204" y="232" width="12" height="40" rx="6" fill="#4ECDC4" transform="rotate(-20 210 252)" />
    </g>

    {/* Child 3 - center, tallest, raising both hands */}
    <g>
      <circle cx="260" cy="175" r="26" fill="#FF8ED4" />
      <rect x="244" y="201" width="32" height="60" rx="16" fill="#FF8ED4" />
      <rect x="238" y="261" width="16" height="42" rx="8" fill="#FF8ED4" />
      <rect x="264" y="261" width="16" height="42" rx="8" fill="#FF8ED4" />
      {/* Both hands raised */}
      <rect x="228" y="160" width="12" height="48" rx="6" fill="#FF8ED4" transform="rotate(-20 234 184)" />
      <rect x="278" y="160" width="12" height="48" rx="6" fill="#FF8ED4" transform="rotate(20 284 184)" />
      <circle cx="224" cy="152" r="8" fill="#FF8ED4" />
      <circle cx="296" cy="152" r="8" fill="#FF8ED4" />
    </g>

    {/* Child 4 - center-right */}
    <g>
      <circle cx="330" cy="210" r="22" fill="#FFE66D" />
      <rect x="318" y="232" width="24" height="48" rx="12" fill="#FFE66D" />
      <rect x="312" y="280" width="14" height="36" rx="7" fill="#FFE66D" />
      <rect x="336" y="280" width="14" height="36" rx="7" fill="#FFE66D" />
      <rect x="342" y="236" width="12" height="38" rx="6" fill="#FFE66D" transform="rotate(-25 348 255)" />
    </g>

    {/* Child 5 - right, small, hand up */}
    <g>
      <circle cx="395" cy="230" r="20" fill="#4ECDC4" />
      <rect x="384" y="250" width="22" height="44" rx="11" fill="#4ECDC4" />
      <rect x="379" y="294" width="12" height="32" rx="6" fill="#4ECDC4" />
      <rect x="399" y="294" width="12" height="32" rx="6" fill="#4ECDC4" />
      <rect x="404" y="215" width="10" height="40" rx="5" fill="#4ECDC4" transform="rotate(15 409 235)" />
      <circle cx="412" cy="210" r="7" fill="#4ECDC4" />
    </g>

    {/* Decorative stars */}
    <motion.path
      d="M80 130 L84 142 L96 142 L86 150 L90 162 L80 154 L70 162 L74 150 L64 142 L76 142 Z"
      fill="#FFE66D"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.5 }}
    />
    <motion.path
      d="M420 100 L423 108 L432 108 L425 113 L428 122 L420 117 L412 122 L415 113 L408 108 L417 108 Z"
      fill="#FF8ED4"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.5 }}
    />
    <motion.circle
      cx="150" cy="120"
      r="6"
      fill="#FF6B35"
      opacity="0.6"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.0, duration: 0.4 }}
    />
    <motion.circle
      cx="380" cy="140"
      r="5"
      fill="#4ECDC4"
      opacity="0.6"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.1, duration: 0.4 }}
    />

    {/* Heart */}
    <motion.path
      d="M245 110 C245 104, 252 98, 258 104 C264 98, 271 104, 271 110 C271 120, 258 128, 258 128 C258 128, 245 120, 245 110 Z"
      fill="#FF6B35"
      opacity="0.7"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.7 }}
      transition={{ delay: 1.3, duration: 0.6, type: 'spring' }}
    />
  </motion.svg>
)

export default HeroIllustration

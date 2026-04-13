const WaveDivider = ({ color = 'var(--color-bg)', flip = false }) => (
  <svg
    viewBox="0 0 1440 80"
    className={`w-full block ${flip ? 'rotate-180' : ''}`}
    preserveAspectRatio="none"
    style={{ marginBottom: flip ? '-1px' : 0, marginTop: flip ? 0 : '-1px' }}
  >
    <path
      d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
      fill={color}
    />
  </svg>
)

export default WaveDivider

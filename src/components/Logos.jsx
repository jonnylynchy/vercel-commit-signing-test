export function VercelLogo({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 76 65" aria-label="Vercel" role="img">
      <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor" />
    </svg>
  )
}

// Stylised Murmur mark: a soft rounded tile with "murmuring" sound bars.
// Swap for the official asset whenever you have it.
export function MurmurLogo({ size = 96 }) {
  const bars = [0.35, 0.7, 1, 0.55, 0.85, 0.4]
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" aria-label="Murmur" role="img">
      <defs>
        <linearGradient id="murmur-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#f472b6" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="92" height="92" rx="26" fill="url(#murmur-g)" />
      {bars.map((h, i) => {
        const height = 52 * h
        return (
          <rect
            key={i}
            className="murmur-bar"
            style={{ animationDelay: `${i * 0.12}s` }}
            x={20 + i * 10}
            y={48 - height / 2}
            width="6"
            height={height}
            rx="3"
            fill="#fff"
          />
        )
      })}
    </svg>
  )
}

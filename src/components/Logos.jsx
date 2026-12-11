import murmurLogo from '../assets/murmur.svg'

export function VercelLogo({ size = 96 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 76 65" aria-label="Vercel" role="img">
      <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="currentColor" />
    </svg>
  )
}

// Official Murmur mark (from cloud.murmur.dev/favicon.svg).
export function MurmurLogo({ size = 96 }) {
  return <img src={murmurLogo} width={size} height={size} alt="Murmur" draggable="false" />
}

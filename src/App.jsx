import { useEffect, useRef, useState } from 'react'
import CursorTrail from './components/CursorTrail.jsx'
import { MurmurLogo, VercelLogo } from './components/Logos.jsx'

/* global __BUILD__ */
const build = __BUILD__

const TITLE = 'Commit signing works'

function useTilt() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth
      const dy = (e.clientY - (r.top + r.height / 2)) / innerHeight
      el.style.setProperty('--rx', `${-dy * 25}deg`)
      el.style.setProperty('--ry', `${dx * 25}deg`)
    }
    addEventListener('pointermove', onMove)
    return () => removeEventListener('pointermove', onMove)
  }, [])
  return ref
}

function Title() {
  let i = 0
  return (
    <h1 className="title" aria-label={TITLE}>
      {TITLE.split(' ').map((word, w) => (
        <span className="word" key={w} aria-hidden="true">
          {[...word].map((ch) => (
            <span className="char" key={i} style={{ '--i': i++ }}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

function CommitCard() {
  const [copied, setCopied] = useState(false)
  const short = build.sha === 'local' ? 'local' : build.sha.slice(0, 7)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(build.sha)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <div className="commit-card">
      <div className="commit-row">
        <span className="commit-msg" title={build.message}>{build.message.split('\n')[0]}</span>
        <span className="verified">
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Verified
        </span>
      </div>
      <div className="commit-meta">
        <span>{build.author}</span>
        <span className="sep">·</span>
        <span className="branch">{build.branch}</span>
        <span className="sep">·</span>
        <button className="sha" onClick={copy} title="Copy full SHA">
          {copied ? 'copied!' : short}
        </button>
        <span className="sep">·</span>
        <span className="env">{build.env}</span>
      </div>
    </div>
  )
}

export default function App() {
  const tiltRef = useTilt()
  return (
    <main className="page">
      <div className="spotlight" aria-hidden="true" />
      <div className="grid" aria-hidden="true" />
      <CursorTrail />

      <section className="hero">
        <div className="logos" ref={tiltRef}>
          <div className="logo logo-vercel">
            <VercelLogo size={84} />
          </div>
          <div className="handshake" aria-hidden="true">
            <span className="pulse" />
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="logo logo-murmur">
            <MurmurLogo size={96} />
          </div>
        </div>

        <p className="eyebrow">
          <span className="key">🔏</span> git commit -S &nbsp;→&nbsp; vercel deploy
        </p>
        <Title />
        <p className="sub">
          Murmur made the change, signed the commit, and Vercel shipped it.
          <br />
          No unverified commits were harmed in the making of this page.
        </p>

        <CommitCard />
        <p className="hint">click anywhere to celebrate ✨</p>
      </section>
    </main>
  )
}

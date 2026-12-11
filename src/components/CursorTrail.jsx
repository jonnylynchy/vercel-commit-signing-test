import { useEffect, useRef } from 'react'

const COLORS = ['#3ee8a5', '#a78bfa', '#f472b6', '#ffffff']

// A canvas of glowing sparks that follow the pointer, plus a burst of
// check-mark confetti on click.
export default function CursorTrail() {
  const canvasRef = useRef(null)
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let particles = []
    let raf
    let mouse = { x: innerWidth / 2, y: innerHeight / 2 }
    let ring = { ...mouse }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = innerWidth * dpr
      canvas.height = innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const spawn = (x, y, n, burst = false) => {
      if (reduced) return
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const speed = burst ? 2 + Math.random() * 6 : Math.random() * 1.2
        particles.push({
          x, y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - (burst ? 2 : 0),
          life: 1,
          decay: burst ? 0.012 + Math.random() * 0.01 : 0.02 + Math.random() * 0.02,
          size: burst ? 6 + Math.random() * 6 : 1.5 + Math.random() * 2.5,
          color: COLORS[(Math.random() * COLORS.length) | 0],
          check: burst && Math.random() > 0.4,
          spin: (Math.random() - 0.5) * 0.3,
          rot: Math.random() * Math.PI,
        })
      }
    }

    const onMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY }
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--my', `${e.clientY}px`)
      spawn(e.clientX, e.clientY, 3)
      const hovering = e.target.closest?.('a, button, .logo, .commit-card')
      ringRef.current?.classList.toggle('hover', !!hovering)
    }
    const onDown = (e) => {
      spawn(e.clientX, e.clientY, 36, true)
      ringRef.current?.classList.add('press')
    }
    const onUp = () => ringRef.current?.classList.remove('press')

    const drawCheck = (p) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.strokeStyle = p.color
      ctx.lineWidth = 2.5
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.beginPath()
      ctx.moveTo(-p.size * 0.5, 0)
      ctx.lineTo(-p.size * 0.1, p.size * 0.4)
      ctx.lineTo(p.size * 0.6, -p.size * 0.4)
      ctx.stroke()
      ctx.restore()
    }

    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      ctx.globalCompositeOperation = 'lighter'
      particles = particles.filter((p) => p.life > 0)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.06
        p.vx *= 0.98
        p.rot += p.spin
        p.life -= p.decay
        ctx.globalAlpha = Math.max(p.life, 0)
        if (p.check) {
          drawCheck(p)
        } else {
          ctx.shadowBlur = 12
          ctx.shadowColor = p.color
          ctx.fillStyle = p.color
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size * p.life + 0.5, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }
      ctx.globalAlpha = 1

      ring.x += (mouse.x - ring.x) * 0.18
      ring.y += (mouse.y - ring.y) * 0.18
      if (dotRef.current) dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`
      if (ringRef.current) ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`
      raf = requestAnimationFrame(tick)
    }
    tick()

    addEventListener('pointermove', onMove)
    addEventListener('pointerdown', onDown)
    addEventListener('pointerup', onUp)
    addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerdown', onDown)
      removeEventListener('pointerup', onUp)
      removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="trail-canvas" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true"><span /></div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true"><span /></div>
    </>
  )
}

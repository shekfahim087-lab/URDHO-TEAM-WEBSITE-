import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// Lightweight canvas particles that react to the pointer. Disabled for reduced motion.
export default function ParticleField() {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w, h, raf, running = true
    const mouse = { x: -999, y: -999 }
    const mobile = window.innerWidth < 700
    const count = mobile ? 34 : 70
    let dots = []
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      w = r.width; h = r.height
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 0.6, c: Math.random() > 0.65 ? '247,148,40' : '120,160,255',
      }))
    }
    const move = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const leave = () => { mouse.x = mouse.y = -999 }

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        d.x += d.vx; d.y += d.vy
        if (d.x < 0 || d.x > w) d.vx *= -1
        if (d.y < 0 || d.y > h) d.vy *= -1
        const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy)
        if (dist < 120) { d.x += (dx / dist) * 1.2; d.y += (dy / dist) * 1.2 }
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(${d.c},0.85)`; ctx.fill()
        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j], l = Math.hypot(d.x - o.x, d.y - o.y)
          if (l < 110) { ctx.strokeStyle = `rgba(120,160,255,${0.14 * (1 - l / 110)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.stroke() }
        }
      }
      raf = requestAnimationFrame(draw)
    }
    const vis = () => { running = !document.hidden; if (running) draw() }

    resize(); draw()
    window.addEventListener('resize', resize)
    canvas.parentElement.addEventListener('pointermove', move)
    canvas.parentElement.addEventListener('pointerleave', leave)
    document.addEventListener('visibilitychange', vis)
    return () => {
      running = false; cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      canvas.parentElement?.removeEventListener('pointermove', move)
      canvas.parentElement?.removeEventListener('pointerleave', leave)
      document.removeEventListener('visibilitychange', vis)
    }
  }, [reduce])

  return <canvas ref={ref} className="particles" aria-hidden="true" />
}

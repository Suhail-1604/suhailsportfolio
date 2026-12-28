import { useEffect, useRef } from 'react'

// Animated network topology: drifting nodes, links between nearby nodes,
// and packets travelling along the links. Reacts to the mouse.
export default function NetworkCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w, h, nodes, packets, raf
    const mouse = { x: -999, y: -999 }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const LINK = 150

    const init = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(90, (w * h) / 14000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() < 0.12 ? 3 : 1.6,
      }))
      packets = []
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > w) n.vx *= -1
          if (n.y < 0 || n.y > h) n.vy *= -1
        }
      }
      const links = []
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < LINK) {
            const near = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < 160
            ctx.strokeStyle = near
              ? `rgba(46,230,166,${0.55 * (1 - d / LINK)})`
              : `rgba(79,179,255,${0.18 * (1 - d / LINK)})`
            ctx.lineWidth = near ? 1.2 : 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
            links.push([a, b])
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = n.r > 2 ? '#2ee6a6' : 'rgba(180,210,235,0.7)'
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
        if (n.r > 2) {
          ctx.strokeStyle = 'rgba(46,230,166,0.25)'
          ctx.beginPath()
          ctx.arc(n.x, n.y, 7, 0, Math.PI * 2)
          ctx.stroke()
        }
      }
      if (!reduce && links.length && packets.length < 14 && Math.random() < 0.08) {
        const [a, b] = links[Math.floor(Math.random() * links.length)]
        packets.push({ a, b, t: 0, s: 0.008 + Math.random() * 0.012 })
      }
      packets = packets.filter((p) => (p.t += p.s) < 1)
      for (const p of packets) {
        const x = p.a.x + (p.b.x - p.a.x) * p.t
        const y = p.a.y + (p.b.y - p.a.y) * p.t
        ctx.fillStyle = '#2ee6a6'
        ctx.shadowColor = '#2ee6a6'
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(x, y, 2.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onResize = () => {
      cancelAnimationFrame(raf)
      init()
      draw()
    }
    init()
    draw()
    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return <canvas ref={ref} className="net-canvas" aria-hidden="true" />
}

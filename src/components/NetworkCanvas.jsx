import { useEffect, useRef } from 'react'

export default function NetworkCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animationId = null
    let width = 0
    let height = 0
    const mouse = { x: null, y: null, radius: 150 }

    const nodes = []

    const initNodes = () => {
      nodes.length = 0
      const area = width * height
      const count = Math.min(82, Math.max(36, Math.floor(area / 17500)))
      for (let i = 0; i < count; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: Math.random() * 1.9 + 1.2,
          pulse: Math.random() * Math.PI * 2,
          isHub: i % 8 === 0,
        })
      }
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initNodes()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const maxDist = width < 640 ? 115 : 155

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        if (!reducedMotion) {
          a.x += a.vx
          a.y += a.vy
          a.pulse += 0.018

          if (a.x <= 0 || a.x >= width) a.vx *= -1
          if (a.y <= 0 || a.y >= height) a.vy *= -1

          // Gentle cursor pull
          if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - a.x
            const dy = mouse.y - a.y
            const dist = Math.hypot(dx, dy)
            if (dist < mouse.radius && dist > 1) {
              a.x += (dx / dist) * 0.25
              a.y += (dy / dist) * 0.25
            }
          }
        }

        // Connecting edges
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.34
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle =
              a.isHub || b.isHub
                ? `rgba(34, 211, 238, ${alpha * 1.25})`
                : `rgba(56, 189, 248, ${alpha})`
            ctx.lineWidth = a.isHub || b.isHub ? 1.15 : 0.85
            ctx.stroke()
          }
        }

        // Highlight link to mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
          const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y)
          if (mDist < mouse.radius) {
            const alpha = (1 - mDist / mouse.radius) * 0.32
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`
            ctx.lineWidth = 0.85
            ctx.stroke()
          }
        }

        // Node glow
        const glowRadius = a.isHub ? a.r * 5.2 : a.r * 3.1
        const pulseBoost = a.isHub ? 0.14 + Math.sin(a.pulse) * 0.08 : 0.08
        const grad = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, glowRadius)
        grad.addColorStop(0, `rgba(34, 211, 238, ${pulseBoost})`)
        grad.addColorStop(1, 'rgba(34, 211, 238, 0)')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(a.x, a.y, glowRadius, 0, Math.PI * 2)
        ctx.fill()

        // Node core
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.isHub ? a.r + 0.9 : a.r, 0, Math.PI * 2)
        ctx.fillStyle = a.isHub ? 'rgba(103, 232, 249, 0.85)' : 'rgba(56, 189, 248, 0.58)'
        ctx.fill()
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(draw)
      }
    }

    const handleMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    const handleLeave = () => {
      mouse.x = null
      mouse.y = null
    }

    resize()
    draw()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  )
}

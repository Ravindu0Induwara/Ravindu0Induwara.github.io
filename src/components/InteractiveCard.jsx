import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function InteractiveCard({
  children,
  className = '',
  delay = 0,
  tilt = true,
  accent = 'cyan',
}) {
  const cardRef = useRef(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false })
  const [rotate, setRotate] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setCursor({ x, y, active: true })

    if (tilt) {
      const rx = ((y / rect.height) - 0.5) * -4.5
      const ry = ((x / rect.width) - 0.5) * 4.5
      setRotate({ x: rx, y: ry })
    }
  }

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }))
    setRotate({ x: 0, y: 0 })
  }

  const spotlightGradient =
    accent === 'indigo'
      ? `radial-gradient(380px circle at ${cursor.x}px ${cursor.y}px, rgba(129, 140, 248, 0.16), rgba(34, 211, 238, 0.08) 45%, transparent 72%)`
      : accent === 'emerald'
        ? `radial-gradient(380px circle at ${cursor.x}px ${cursor.y}px, rgba(52, 211, 153, 0.14), rgba(56, 189, 248, 0.08) 45%, transparent 72%)`
        : `radial-gradient(400px circle at ${cursor.x}px ${cursor.y}px, rgba(34, 211, 238, 0.16), rgba(129, 140, 248, 0.08) 45%, transparent 72%)`

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay }}
      animate={
        tilt
          ? {
              rotateX: rotate.x,
              rotateY: rotate.y,
              y: cursor.active ? -3 : 0,
            }
          : { y: cursor.active ? -3 : 0 }
      }
      style={{ transformPerspective: 1000 }}
      className={`glass-panel glass-panel-hover relative overflow-hidden ${className}`}
    >
      {/* Interactive mouse-following spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: spotlightGradient,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.article>
  )
}

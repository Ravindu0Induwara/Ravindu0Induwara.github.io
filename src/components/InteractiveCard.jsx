import { useRef } from 'react'
import { motion } from 'framer-motion'

export default function InteractiveCard({
  children,
  className = '',
  delay = 0,
  tilt = true,
  accent = 'cyan',
}) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const canHover = window.matchMedia('(hover: hover)').matches
    if (!canHover) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)

    if (tilt) {
      const rx = ((y / rect.height) - 0.5) * -4
      const ry = ((x / rect.width) - 0.5) * 4
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`
    }
  }

  const handleMouseLeave = () => {
    const el = cardRef.current
    if (!el) return
    if (tilt) {
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
    }
  }

  const accentVars =
    accent === 'indigo'
      ? {
          '--spot-color': 'rgba(129, 140, 248, 0.16)',
          '--spot-secondary': 'rgba(34, 211, 238, 0.07)',
        }
      : accent === 'emerald'
        ? {
            '--spot-color': 'rgba(52, 211, 153, 0.14)',
            '--spot-secondary': 'rgba(56, 189, 248, 0.07)',
          }
        : {
            '--spot-color': 'rgba(34, 211, 238, 0.16)',
            '--spot-secondary': 'rgba(129, 140, 248, 0.07)',
          }

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] }}
      style={accentVars}
      className={`glass-panel glass-panel-hover interactive-card relative overflow-hidden ${className}`}
    >
      <div aria-hidden="true" className="interactive-card-glow pointer-events-none absolute inset-0" />
      <div className="relative z-10 h-full">{children}</div>
    </motion.article>
  )
}

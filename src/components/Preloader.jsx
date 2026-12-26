import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return !reduced && !window.sessionStorage.getItem('ri_intro_seen')
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!visible) return undefined
    const timer = window.setTimeout(() => {
      setVisible(false)
      try {
        window.sessionStorage.setItem('ri_intro_seen', '1')
      } catch {
        // Ignore storage errors
      }
    }, 1050)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050b18] px-6 text-slate-100"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.32em] text-cyan-300">
              Network &amp; Systems Engineer
            </p>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Ravindu Induwara
            </p>
            <div className="mx-auto mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

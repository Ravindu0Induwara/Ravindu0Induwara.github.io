import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Code2, Database, Globe, Network, Sparkles, Terminal } from 'lucide-react'
import { SKILL_CATEGORIES, SOFT_SKILLS } from '../data/portfolioData'

const ICON_MAP = {
  network: Network,
  code: Code2,
  globe: Globe,
  database: Database,
  terminal: Terminal,
  sparkles: Sparkles,
}

const byId = (id) => SKILL_CATEGORIES.find((c) => c.id === id)

// Put Networking Technologies & Infrastructure prominently in the center
const ALL_SKILL_CARDS = [
  byId('programming'),
  byId('web'),
  { ...byId('networking'), isCenterpiece: true },
  byId('databases'),
  byId('tools'),
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    icon: 'sparkles',
    description: 'Core interpersonal, leadership, and problem-solving strengths.',
    skills: SOFT_SKILLS,
  },
].filter(Boolean)

const DECK_THEMES = [
  {
    bg: 'from-[#1a1f4b] via-[#12173a] to-[#090e26]',
    border: 'border-indigo-400/45',
    badge: 'bg-indigo-400/15 text-indigo-200 border-indigo-400/35',
    accentBar: 'from-indigo-400 to-violet-400',
    glow: 'shadow-[0_22px_52px_-12px_rgba(129,140,248,0.34)]',
    tilt: -5.5,
    yOffset: 16,
  },
  {
    bg: 'from-[#0b3330] via-[#082524] to-[#061517]',
    border: 'border-emerald-400/45',
    badge: 'bg-emerald-400/15 text-emerald-200 border-emerald-400/35',
    accentBar: 'from-emerald-400 to-teal-300',
    glow: 'shadow-[0_22px_52px_-12px_rgba(52,211,153,0.3)]',
    tilt: -2.5,
    yOffset: 8,
  },
  // Centerpiece Networking card
  {
    bg: 'from-[#0e3663] via-[#0a2344] to-[#06142a]',
    border: 'border-cyan-300/75',
    badge: 'bg-cyan-400/20 text-cyan-200 border-cyan-300/50',
    accentBar: 'from-cyan-300 via-sky-400 to-indigo-400',
    glow: 'shadow-[0_26px_64px_-10px_rgba(34,211,238,0.45)]',
    tilt: 0,
    yOffset: -10,
  },
  {
    bg: 'from-[#13294b] via-[#0d1e38] to-[#071224]',
    border: 'border-sky-400/45',
    badge: 'bg-sky-400/15 text-sky-200 border-sky-400/35',
    accentBar: 'from-sky-400 to-blue-400',
    glow: 'shadow-[0_22px_52px_-12px_rgba(56,189,248,0.3)]',
    tilt: 2.5,
    yOffset: 8,
  },
  {
    bg: 'from-[#2e1e48] via-[#1e1533] to-[#0d0b1e]',
    border: 'border-fuchsia-400/45',
    badge: 'bg-fuchsia-400/15 text-fuchsia-200 border-fuchsia-400/35',
    accentBar: 'from-fuchsia-400 to-pink-400',
    glow: 'shadow-[0_22px_52px_-12px_rgba(232,121,249,0.3)]',
    tilt: 4.5,
    yOffset: 14,
  },
  {
    bg: 'from-[#2c2510] via-[#1f190b] to-[#110e06]',
    border: 'border-amber-400/45',
    badge: 'bg-amber-400/15 text-amber-200 border-amber-400/35',
    accentBar: 'from-amber-400 to-orange-400',
    glow: 'shadow-[0_22px_52px_-12px_rgba(251,191,36,0.28)]',
    tilt: 6.2,
    yOffset: 20,
  },
]

export default function Skills() {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [mobileOpenIndex, setMobileOpenIndex] = useState(null)

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
            03 · Technical Capabilities
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Technical Skills
          </h2>
        </motion.div>

        {/* Desktop Fanned Stackable Cards — Networking centered & highlighted */}
        <div
          onMouseLeave={() => setHoveredIndex(null)}
          className="hidden py-10 lg:flex lg:items-center lg:justify-center"
        >
          <div className="flex w-full items-center justify-center">
            {ALL_SKILL_CARDS.map((cat, idx) => {
              const Icon = ICON_MAP[cat.icon] || Network
              const theme = DECK_THEMES[idx % DECK_THEMES.length]
              const isActive = hoveredIndex === idx
              const isCenter = Boolean(cat.isCenterpiece)
              const baseZ = isCenter ? 28 : 10 + (idx < 2 ? idx : 5 - idx)

              return (
                <motion.article
                  key={cat.id}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  initial={{ opacity: 0, y: 26, rotate: theme.tilt }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  animate={{
                    rotate: isActive ? 0 : theme.tilt,
                    y: isActive ? -28 : theme.yOffset,
                    scale: isActive ? (isCenter ? 1.09 : 1.06) : isCenter ? 1.04 : 0.94,
                    zIndex: isActive ? 50 : baseZ,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  style={{ marginLeft: idx === 0 ? 0 : '-54px' }}
                  className={`relative shrink-0 cursor-pointer rounded-3xl border bg-gradient-to-br p-5 ${
                    isCenter ? 'w-72' : 'w-56'
                  } ${theme.bg} ${theme.border} ${
                    isActive || isCenter ? theme.glow : 'shadow-xl shadow-black/50'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div
                      className={`h-1.5 w-14 rounded-full bg-gradient-to-r ${theme.accentBar}`}
                    />
                    {isCenter && (
                      <span className="rounded-full border border-cyan-300/40 bg-cyan-400/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                        Core Focus
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${theme.badge}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {cat.skills.length} Skills
                      </p>
                      <h3 className="font-display text-base font-bold leading-snug text-white">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {cat.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(isActive ? cat.skills : cat.skills.slice(0, isCenter ? 7 : 4)).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-black/25 px-2 py-1 text-[11px] font-medium text-slate-100"
                      >
                        {skill}
                      </span>
                    ))}
                    {!isActive && cat.skills.length > (isCenter ? 7 : 4) && (
                      <span className="rounded-md border border-white/10 bg-white/10 px-2 py-1 font-mono text-[10px] text-slate-200">
                        +{cat.skills.length - (isCenter ? 7 : 4)}
                      </span>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>

        {/* Mobile / Tablet Stacked Deck (Networking first on mobile for prominence) */}
        <div className="space-y-3 lg:hidden">
          {[...ALL_SKILL_CARDS]
            .sort((a, b) => (b.isCenterpiece ? 1 : 0) - (a.isCenterpiece ? 1 : 0))
            .map((cat, idx) => {
              const Icon = ICON_MAP[cat.icon] || Network
              const theme = cat.isCenterpiece ? DECK_THEMES[2] : DECK_THEMES[idx % DECK_THEMES.length]
              const isActive = mobileOpenIndex === idx
              return (
                <motion.article
                  key={cat.id}
                  onClick={() => setMobileOpenIndex(isActive ? null : idx)}
                  animate={{ scale: isActive ? 1.01 : 1 }}
                  transition={{ duration: 0.2 }}
                  className={`cursor-pointer rounded-2xl border bg-gradient-to-br p-5 ${theme.bg} ${theme.border} ${
                    isActive || cat.isCenterpiece ? theme.glow : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${theme.badge}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-base font-bold text-white">
                            {cat.title}
                          </h3>
                          {cat.isCenterpiece && (
                            <span className="rounded-full border border-cyan-300/40 bg-cyan-400/15 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-cyan-200">
                              Core
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300">{cat.skills.length} skills</p>
                      </div>
                    </div>
                    {!cat.isCenterpiece && (
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isActive ? 'rotate-180 text-cyan-300' : ''
                        }`}
                      />
                    )}
                  </div>
                  {(isActive || cat.isCenterpiece) && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-xs font-medium text-slate-100"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.article>
              )
            })}
        </div>
      </div>
    </section>
  )
}

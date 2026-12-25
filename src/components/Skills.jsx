import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Database, Globe, Layers, LayoutGrid, Network, Sparkles, Terminal } from 'lucide-react'
import { SKILL_CATEGORIES, SOFT_SKILLS } from '../data/portfolioData'
import InteractiveCard from './InteractiveCard'

const ICON_MAP = {
  network: Network,
  code: Code2,
  globe: Globe,
  database: Database,
  terminal: Terminal,
}

const DECK_THEMES = [
  {
    bg: 'from-[#0b2748] via-[#091c36] to-[#061224]',
    border: 'border-cyan-400/45',
    badge: 'bg-cyan-400/15 text-cyan-200 border-cyan-400/35',
    accentBar: 'from-cyan-400 to-sky-400',
    glow: 'shadow-[0_20px_50px_-15px_rgba(34,211,238,0.28)]',
    tilt: -5,
    yOffset: 10,
  },
  {
    bg: 'from-[#1a1f4b] via-[#12173a] to-[#090e26]',
    border: 'border-indigo-400/45',
    badge: 'bg-indigo-400/15 text-indigo-200 border-indigo-400/35',
    accentBar: 'from-indigo-400 to-violet-400',
    glow: 'shadow-[0_20px_50px_-15px_rgba(129,140,248,0.28)]',
    tilt: -2.2,
    yOffset: 2,
  },
  {
    bg: 'from-[#0b3330] via-[#082524] to-[#061517]',
    border: 'border-emerald-400/45',
    badge: 'bg-emerald-400/15 text-emerald-200 border-emerald-400/35',
    accentBar: 'from-emerald-400 to-teal-300',
    glow: 'shadow-[0_20px_50px_-15px_rgba(52,211,153,0.25)]',
    tilt: 0.5,
    yOffset: -4,
  },
  {
    bg: 'from-[#13294b] via-[#0d1e38] to-[#071224]',
    border: 'border-sky-400/45',
    badge: 'bg-sky-400/15 text-sky-200 border-sky-400/35',
    accentBar: 'from-sky-400 to-blue-400',
    glow: 'shadow-[0_20px_50px_-15px_rgba(56,189,248,0.25)]',
    tilt: 2.8,
    yOffset: 2,
  },
  {
    bg: 'from-[#2e1e48] via-[#1e1533] to-[#0d0b1e]',
    border: 'border-fuchsia-400/45',
    badge: 'bg-fuchsia-400/15 text-fuchsia-200 border-fuchsia-400/35',
    accentBar: 'from-fuchsia-400 to-pink-400',
    glow: 'shadow-[0_20px_50px_-15px_rgba(232,121,249,0.25)]',
    tilt: 5,
    yOffset: 10,
  },
]

export default function Skills() {
  const [viewMode, setViewMode] = useState('stack') // 'stack' | 'grid'
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState('all')

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory)

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              03 · Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical Skills
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* View switcher */}
            <div className="inline-flex rounded-xl border border-sky-400/20 bg-slate-900/80 p-1">
              <button
                type="button"
                onClick={() => {
                  setViewMode('stack')
                  setSelectedCategory('all')
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'stack'
                    ? 'bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Card Stack
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Grid View
              </button>
            </div>
          </div>
        </motion.div>

        {viewMode === 'stack' ? (
          <div>
            {/* Quick category pills to focus any card in the stack */}
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {SKILL_CATEGORIES.map((cat, idx) => {
                const isSelected = activeIndex === idx
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-gradient-to-r from-cyan-400 to-indigo-400 text-slate-950 shadow-md shadow-cyan-500/20'
                        : 'border border-sky-400/20 bg-slate-900/75 text-slate-300 hover:border-cyan-400/45 hover:text-white'
                    }`}
                  >
                    {cat.title.split(' ')[0]}
                  </button>
                )
              })}
            </div>

            {/* Desktop Fanned Stackable Cards (like reference deck) */}
            <div className="hidden py-6 lg:flex lg:items-center lg:justify-center">
              <div className="flex w-full max-w-5xl items-center justify-center">
                {SKILL_CATEGORIES.map((cat, idx) => {
                  const Icon = ICON_MAP[cat.icon] || Network
                  const theme = DECK_THEMES[idx % DECK_THEMES.length]
                  const isActive = activeIndex === idx
                  return (
                    <motion.article
                      key={cat.id}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      initial={{ opacity: 0, y: 28, rotate: theme.tilt }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      animate={{
                        rotate: isActive ? 0 : theme.tilt,
                        y: isActive ? -22 : theme.yOffset,
                        scale: isActive ? 1.06 : 0.96,
                        zIndex: isActive ? 30 : 10 + idx,
                      }}
                      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                      style={{ marginLeft: idx === 0 ? 0 : '-54px' }}
                      className={`relative w-64 shrink-0 cursor-pointer rounded-3xl border bg-gradient-to-br p-5 ${theme.bg} ${theme.border} ${
                        isActive ? theme.glow : 'shadow-xl shadow-black/50'
                      }`}
                    >
                      <div
                        className={`mb-4 h-1.5 w-14 rounded-full bg-gradient-to-r ${theme.accentBar}`}
                      />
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
                        {(isActive ? cat.skills : cat.skills.slice(0, 6)).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-white/10 bg-black/25 px-2 py-1 text-[11px] font-medium text-slate-100"
                          >
                            {skill}
                          </span>
                        ))}
                        {!isActive && cat.skills.length > 6 && (
                          <span className="rounded-md border border-white/10 bg-white/10 px-2 py-1 font-mono text-[10px] text-slate-200">
                            +{cat.skills.length - 6}
                          </span>
                        )}
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </div>

            {/* Mobile / Tablet Stacked Deck */}
            <div className="space-y-3 lg:hidden">
              {SKILL_CATEGORIES.map((cat, idx) => {
                const Icon = ICON_MAP[cat.icon] || Network
                const theme = DECK_THEMES[idx % DECK_THEMES.length]
                const isActive = activeIndex === idx
                return (
                  <motion.article
                    key={cat.id}
                    onClick={() => setActiveIndex(idx)}
                    animate={{ scale: isActive ? 1.01 : 1 }}
                    transition={{ duration: 0.2 }}
                    className={`cursor-pointer rounded-2xl border bg-gradient-to-br p-5 ${theme.bg} ${theme.border} ${
                      isActive ? theme.glow : ''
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
                          <h3 className="font-display text-base font-bold text-white">
                            {cat.title}
                          </h3>
                          <p className="text-xs text-slate-300">{cat.skills.length} skills</p>
                        </div>
                      </div>
                    </div>
                    {isActive && (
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
        ) : (
          <div>
            <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by category">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-md shadow-cyan-500/20'
                    : 'border border-sky-400/20 bg-slate-900/75 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                All Categories
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-md shadow-cyan-500/20'
                      : 'border border-sky-400/20 bg-slate-900/75 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  {cat.title.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleCategories.map((cat, idx) => {
                const Icon = ICON_MAP[cat.icon] || Network
                const isNetworking = cat.id === 'networking' && selectedCategory === 'all'
                const accent = idx % 3 === 1 ? 'indigo' : idx % 3 === 2 ? 'emerald' : 'cyan'
                return (
                  <InteractiveCard
                    key={cat.id}
                    delay={idx * 0.05}
                    accent={accent}
                    className={`rounded-2xl p-6 ${isNetworking ? 'md:col-span-2' : ''} ${
                      selectedCategory !== 'all' ? 'md:col-span-2 lg:col-span-3' : ''
                    }`}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-cyan-400/15 to-indigo-400/15 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">{cat.title}</h3>
                        <p className="text-xs text-slate-400">{cat.description}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-sky-400/20 bg-[#08152d] px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </InteractiveCard>
                )
              })}
            </div>
          </div>
        )}

        {/* Soft skills row */}
        <InteractiveCard className="mt-8 rounded-2xl p-5 sm:p-6" tilt={false} accent="indigo">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <Sparkles className="h-4 w-4 text-indigo-300" />
              <span>Soft Skills</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SOFT_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-indigo-400/20 bg-slate-950/60 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </InteractiveCard>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Database, Globe, Network, Sparkles, Terminal } from 'lucide-react'
import { SKILL_CATEGORIES, SOFT_SKILLS } from '../data/portfolioData'
import InteractiveCard from './InteractiveCard'

const ICON_MAP = {
  network: Network,
  code: Code2,
  globe: Globe,
  database: Database,
  terminal: Terminal,
}

export default function Skills() {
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
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
              03 · Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical Skills
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'border border-sky-400/20 bg-slate-900/60 text-slate-300 hover:border-cyan-400/40 hover:text-white'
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
                    : 'border border-sky-400/20 bg-slate-900/60 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </motion.div>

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
                      className="rounded-lg border border-sky-400/20 bg-[#08152d]/95 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </InteractiveCard>
            )
          })}
        </div>

        {/* Soft skills row */}
        <InteractiveCard className="mt-6 rounded-2xl p-5 sm:p-6" tilt={false} accent="indigo">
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

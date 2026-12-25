import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, ChevronDown, Compass, GraduationCap, MapPin } from 'lucide-react'
import { FOCUS_HIGHLIGHTS, PROFILE } from '../data/portfolioData'
import InteractiveCard from './InteractiveCard'

const ICONS = [Compass, Award, GraduationCap, MapPin]

export default function About() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            01 · Identity &amp; Direction
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About Me
          </h2>
        </motion.div>

        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Portrait card */}
          <InteractiveCard className="rounded-2xl p-3 lg:col-span-4" accent="indigo">
            <div className="aspect-square overflow-hidden rounded-xl bg-slate-900">
              <img
                src={PROFILE.images.aboutPortrait}
                alt="Ravindu Induwara (K.G.R.I. Nishshanka) studio portrait"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="px-2 pb-1 pt-3.5 text-center">
              <p className="font-display text-base font-semibold text-white">
                {PROFILE.displayName}
              </p>
              <p className="mt-0.5 text-xs text-slate-400">
                {PROFILE.fullName} · {PROFILE.location}
              </p>
            </div>
          </InteractiveCard>

          {/* Bio content */}
          <InteractiveCard className="rounded-2xl p-6 sm:p-8 lg:col-span-8" delay={0.08}>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              {PROFILE.summary}
            </p>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {PROFILE.extendedBio}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-white"
            >
              <span>{expanded ? 'Show less' : 'Read more'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {FOCUS_HIGHLIGHTS.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length]
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-xl border border-sky-400/15 bg-slate-950/55 p-4 transition-colors hover:border-indigo-400/35"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/15 to-indigo-400/15 text-cyan-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">{item.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </InteractiveCard>
        </div>
      </div>
    </section>
  )
}

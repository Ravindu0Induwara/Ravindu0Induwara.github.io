import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Compass, Award } from 'lucide-react'
import { FOCUS_HIGHLIGHTS, PROFILE } from '../data/portfolioData'

const ICONS = [Compass, Award, GraduationCap, MapPin]

export default function About() {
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

        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <div className="glass-panel overflow-hidden rounded-2xl p-2.5">
              <div className="aspect-square overflow-hidden rounded-xl bg-slate-900">
                <img
                  src={PROFILE.images.aboutPortrait}
                  alt="Ravindu Induwara (K.G.R.I. Nishshanka) studio portrait"
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="px-2 pb-1 pt-3 text-center">
                <p className="font-display text-base font-semibold text-white">
                  {PROFILE.displayName}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  {PROFILE.fullName} · {PROFILE.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Bio content */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
                {PROFILE.summary}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {PROFILE.extendedBio}
              </p>

              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {FOCUS_HIGHLIGHTS.map((item, idx) => {
                  const Icon = ICONS[idx % ICONS.length]
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 rounded-xl border border-sky-400/15 bg-slate-900/50 p-4"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, CheckCircle2, ChevronDown, ShieldCheck } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolioData'
import InteractiveCard from './InteractiveCard'

export default function Certifications() {
  const [showDomains, setShowDomains] = useState(false)

  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
            05 · Professional Training
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Certifications &amp; Achievements
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {CERTIFICATIONS.map((cert) => (
            <InteractiveCard
              key={cert.id}
              accent="cyan"
              className="rounded-2xl p-6 sm:p-8 lg:col-span-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/15 to-indigo-400/15 text-cyan-300">
                    <ShieldCheck className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-sky-300">{cert.issuer}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                  {cert.status}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {cert.description}
              </p>

              <button
                type="button"
                onClick={() => setShowDomains((prev) => !prev)}
                aria-expanded={showDomains}
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-white"
              >
                <span>
                  {showDomains
                    ? 'Hide Training Domains'
                    : `View Training Domains (${cert.domains.length})`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    showDomains ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {showDomains && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {cert.domains.map((domain) => (
                        <div
                          key={domain}
                          className="flex items-center gap-2 rounded-xl border border-sky-400/20 bg-slate-950/60 px-3.5 py-2.5 text-xs font-medium text-slate-200"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{domain}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </InteractiveCard>
          ))}

          <InteractiveCard
            delay={0.08}
            accent="emerald"
            className="flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-4"
          >
            <div>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                <Award className="h-5 w-5" />
              </span>
              <p className="mt-4 font-mono text-xs uppercase tracking-wider text-emerald-300">
                Academic Achievement · 2022
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                G.C.E. A/L District Rank 10
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Achieved District Rank 10 in the Kegalle District with AAB results and a Z-Score of
                2.2640.
              </p>
            </div>

            <div className="mt-6 border-t border-sky-400/15 pt-4 font-mono text-xs text-slate-400">
              Results: <span className="text-white">AAB</span> · Z-Score:{' '}
              <span className="text-emerald-300">2.2640</span>
            </div>
          </InteractiveCard>
        </div>
      </div>
    </section>
  )
}

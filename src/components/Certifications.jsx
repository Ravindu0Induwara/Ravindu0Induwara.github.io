import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, CheckCircle2, ChevronDown, ShieldCheck, Trophy } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolioData'
import InteractiveCard from './InteractiveCard'

export default function Certifications() {
  const [showDomains, setShowDomains] = useState(true)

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
            05 · Professional Training &amp; Honors
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Certifications &amp; Achievements
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Cisco CCNA Credential Card */}
          {CERTIFICATIONS.map((cert) => (
            <InteractiveCard
              key={cert.id}
              accent="cyan"
              className="rounded-2xl p-6 sm:p-8 lg:col-span-7"
            >
              {/* Credential header strip */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-sky-400/15 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                  Cisco Networking Academy · Track 200-301
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-xs font-semibold text-amber-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
                  {cert.status}
                </span>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-400/20 to-indigo-400/20 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.18)]">
                  <ShieldCheck className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-sky-300">{cert.issuer}</p>
                </div>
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
                      {cert.domains.map((domain, dIdx) => (
                        <div
                          key={domain}
                          className="flex items-center gap-2.5 rounded-xl border border-sky-400/20 bg-slate-950/65 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/45"
                        >
                          <span className="font-mono text-[10px] font-semibold text-cyan-400">
                            0{dIdx + 1}
                          </span>
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          <span>{domain}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </InteractiveCard>
          ))}

          {/* Academic Achievement Highlight Card */}
          <InteractiveCard
            delay={0.08}
            accent="emerald"
            className="flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-emerald-400/15 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                  Academic Merit · 2022
                </span>
                <Trophy className="h-4 w-4 text-emerald-300" />
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                  <Award className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    G.C.E. A/L District Rank 10
                  </h3>
                  <p className="mt-1 text-xs font-medium text-emerald-300/90">
                    Kegalle District, Sri Lanka
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                Ranked 10th in the Kegalle District at the 2022 G.C.E. Advanced Level Examination,
                earning admission to the BICT (Hons) program at the University of Sri
                Jayewardenepura.
              </p>
            </div>

            {/* 3-stat architectural strip */}
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-emerald-400/20 bg-slate-950/65 p-3 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Rank</p>
                <p className="mt-1 font-display text-xl font-bold text-emerald-300">#10</p>
              </div>
              <div className="rounded-xl border border-emerald-400/20 bg-slate-950/65 p-3 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Grades
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">AAB</p>
              </div>
              <div className="rounded-xl border border-emerald-400/20 bg-slate-950/65 p-3 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Z-Score
                </p>
                <p className="mt-1 font-display text-xl font-bold text-cyan-300">2.2640</p>
              </div>
            </div>
          </InteractiveCard>
        </div>
      </div>
    </section>
  )
}

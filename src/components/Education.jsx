import { motion } from 'framer-motion'
import { Calendar, GraduationCap, BookOpen } from 'lucide-react'
import { EDUCATION } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            02 · Academic Background
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Education
          </h2>
        </motion.div>

        <div className="relative ml-3 border-l border-sky-400/25 pl-7 sm:ml-4 sm:pl-10">
          {EDUCATION.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative ${idx !== EDUCATION.length - 1 ? 'mb-10' : ''}`}
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[37px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/60 bg-[#050b18] shadow-[0_0_14px_rgba(34,211,238,0.45)] sm:-left-[49px]"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.period}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.degree}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-sky-300 sm:text-base">
                      <GraduationCap className="h-4 w-4 shrink-0" />
                      <span>
                        {item.specialization} · {item.institution}
                      </span>
                    </p>
                  </div>
                </div>

                {item.highlights && (
                  <div className="mt-6">
                    <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                      <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.highlights.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-sky-400/15 bg-slate-900/65 px-3 py-1.5 text-xs font-medium text-slate-200"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {item.metrics && (
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {item.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-sky-400/15 bg-slate-900/60 px-4 py-3"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {metric.label}
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-cyan-300">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

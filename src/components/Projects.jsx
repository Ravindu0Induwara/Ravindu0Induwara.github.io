import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { PROJECTS } from '../data/portfolioData'
import ProjectCardVisual from './ProjectCardVisual'

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured)
  const others = PROJECTS.filter((p) => !p.featured)

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            04 · Selected Engineering Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects
          </h2>
        </motion.div>

        {/* Featured networking projects */}
        <div className="grid gap-6 lg:grid-cols-2">
          {featured.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`glass-panel glass-panel-hover flex flex-col rounded-2xl p-5 sm:p-6 ${
                project.highlightFullWidth ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8' : ''
              }`}
            >
              <div className={project.highlightFullWidth ? 'lg:col-span-5' : ''}>
                {project.image ? (
                  <a
                    href={project.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Click to view full-resolution topology"
                    className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-sky-400/20 bg-white"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="eager"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-cyan-400/35 bg-[#050b18]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-200 backdrop-blur-sm transition-colors group-hover:border-cyan-300 group-hover:text-white">
                      View Full Topology
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </a>
                ) : (
                  <ProjectCardVisual type={project.topology} />
                )}
              </div>

              <div className={project.highlightFullWidth ? 'flex flex-col lg:col-span-7' : 'flex flex-1 flex-col'}>
              <div className={`${project.highlightFullWidth ? 'mt-5 lg:mt-0' : 'mt-5'} flex flex-wrap items-center justify-between gap-2`}>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                  <Layers className="h-3 w-3" />
                  {project.highlightFullWidth ? 'Latest · ' : 'Featured · '}
                  {project.year}
                </span>
                {project.linkHref && (
                  <a
                    href={project.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition-colors hover:text-cyan-200"
                  >
                    {project.linkType === 'linkedin' ? (
                      <LinkedinIcon className="h-3.5 w-3.5" />
                    ) : (
                      <GithubIcon className="h-3.5 w-3.5" />
                    )}
                    {project.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-sky-300/90">{project.category}</p>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

              <div className="mt-4 rounded-xl border border-sky-400/15 bg-slate-900/45 p-3.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  Individual Contribution
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {project.contribution}
                </p>
              </div>

              {project.functionalities && (
                <ul className="mt-4 space-y-1.5">
                  {project.functionalities.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-sky-400/15 bg-[#08152d] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional projects */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {others.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-5 sm:p-6"
            >
              {project.image ? (
                <div className="relative h-60 w-full overflow-hidden rounded-xl border border-sky-400/15 bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="h-full w-full object-cover object-[center_28%]"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050b18]/80 to-transparent"
                  />
                  <span className="absolute bottom-2.5 left-3 rounded-md border border-cyan-400/30 bg-[#050b18]/80 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300 backdrop-blur-sm">
                    University Showcase · USJ
                  </span>
                </div>
              ) : (
                <ProjectCardVisual type={project.topology} />
              )}

              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="rounded-full border border-sky-400/20 bg-slate-900/60 px-3 py-1 font-mono text-[11px] font-medium text-sky-300">
                  {project.year}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-white">{project.title}</h3>
              <p className="mt-1 text-xs font-medium text-sky-300/90">{project.category}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-200">Contribution: </span>
                {project.contribution}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-sky-400/15 bg-[#08152d] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

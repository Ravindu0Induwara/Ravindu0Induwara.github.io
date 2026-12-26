import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  X,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { PROJECTS } from '../data/portfolioData'
import ProjectCardVisual from './ProjectCardVisual'
import InteractiveCard from './InteractiveCard'

const FILTERS = [
  { id: 'all', label: 'All Work' },
  { id: 'networking', label: 'Networking' },
  { id: 'web', label: 'Full-Stack' },
  { id: 'iot', label: 'IoT & Embedded' },
]

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true
  if (filterId === 'networking') {
    return (
      project.id === 'vlsm-multi-router-network' ||
      project.id === 'enterprise-network' ||
      project.id === 'etherchannel-lacp'
    )
  }
  if (filterId === 'web') return project.id === 'smart-lost-found'
  if (filterId === 'iot') return project.id === 'lumosense'
  return true
}

function ProjectSlideshow({ images, onOpenLightbox }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || images.length <= 1) return undefined
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length)
    }, 3800)
    return () => window.clearInterval(timer)
  }, [paused, images.length])

  const prevSlide = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const nextSlide = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIndex((prev) => (prev + 1) % images.length)
  }

  const current = images[index]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="group relative h-52 w-full overflow-hidden rounded-xl border border-sky-400/20 bg-slate-900 sm:h-60"
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={current.src}
          src={current.src}
          alt={current.alt}
          onClick={() => onOpenLightbox(current)}
          initial={{ opacity: 0.25, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 0.35 }}
          className="h-full w-full cursor-zoom-in object-cover object-center"
          loading="lazy"
        />
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050b18]/85 via-[#050b18]/30 to-transparent"
      />

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous photo"
        className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#050b18]/75 text-white opacity-85 backdrop-blur-sm transition-all hover:border-cyan-400 hover:text-cyan-300"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next photo"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#050b18]/75 text-white opacity-85 backdrop-blur-sm transition-all hover:border-cyan-400 hover:text-cyan-300"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-5 bg-cyan-300' : 'w-1.5 bg-white/45 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpenLightbox(current)}
          className="inline-flex items-center gap-1 rounded-md border border-cyan-400/35 bg-[#050b18]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-200 backdrop-blur-sm transition-colors hover:border-cyan-300 hover:text-white"
        >
          <Maximize2 className="h-3 w-3" />
          Expand
        </button>
      </div>
    </div>
  )
}

function ProjectCard({ project, idx, isFullWidth = false, onOpenLightbox }) {
  const [expanded, setExpanded] = useState(false)
  const visibleTech = expanded ? project.technologies : project.technologies.slice(0, 4)
  const hiddenTechCount = Math.max(0, project.technologies.length - 4)
  const hasExtraDetails = Boolean(
    project.contribution || project.functionalities?.length || hiddenTechCount > 0
  )
  const indexLabel = String(idx + 1).padStart(2, '0')

  return (
    <InteractiveCard
      delay={idx * 0.05}
      accent={isFullWidth ? 'cyan' : idx % 2 === 0 ? 'indigo' : 'emerald'}
      className={`flex flex-col rounded-2xl p-5 sm:p-6 ${isFullWidth ? 'lg:col-span-2' : ''}`}
    >
      <div className={isFullWidth ? 'grid items-center gap-7 lg:grid-cols-12' : 'flex h-full flex-col'}>
        {/* Media column */}
        <div className={isFullWidth ? 'lg:col-span-5' : ''}>
          {project.images?.length ? (
            <ProjectSlideshow images={project.images} onOpenLightbox={onOpenLightbox} />
          ) : project.image ? (
            <button
              type="button"
              onClick={() => onOpenLightbox({ src: project.image, alt: project.imageAlt })}
              className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-sky-400/20 bg-slate-900 text-left ${
                isFullWidth ? 'aspect-[16/10]' : 'h-52 sm:h-60'
              }`}
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                loading={isFullWidth ? 'eager' : 'lazy'}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050b18]/80 to-transparent"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-cyan-400/35 bg-[#050b18]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-200 backdrop-blur-sm transition-colors group-hover:border-cyan-300 group-hover:text-white">
                <Maximize2 className="h-3 w-3" />
                Inspect Topology
              </span>
            </button>
          ) : (
            <ProjectCardVisual type={project.topology} />
          )}
        </div>

        {/* Content column */}
        <div className={isFullWidth ? 'flex flex-col lg:col-span-7' : 'flex flex-1 flex-col'}>
          <div className={`${isFullWidth ? 'mt-5 lg:mt-0' : 'mt-5'} flex flex-wrap items-center justify-between gap-2`}>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-slate-500">
                {indexLabel}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                  project.featured
                    ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300'
                    : 'border-indigo-400/30 bg-indigo-400/10 text-indigo-300'
                }`}
              >
                <Layers className="h-3 w-3" />
                {isFullWidth ? 'Latest · ' : project.featured ? 'Featured · ' : ''}
                {project.year}
              </span>
            </div>

            {project.linkHref && (
              <a
                href={project.linkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/20 bg-slate-950/60 px-2.5 py-1 text-xs font-semibold text-sky-300 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                {project.linkType === 'linkedin' ? (
                  <LinkedinIcon className="h-3.5 w-3.5" />
                ) : (
                  <GithubIcon className="h-3.5 w-3.5" />
                )}
                <span>{project.linkType === 'linkedin' ? 'LinkedIn Post' : 'GitHub Repo'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-sky-300/90">{project.category}</p>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                {project.contribution && (
                  <div className="mt-4 rounded-xl border border-sky-400/20 bg-slate-950/60 p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                      Individual Contribution
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {project.contribution}
                    </p>
                  </div>
                )}

                {project.functionalities && (
                  <ul className="mt-4 space-y-1.5">
                    {project.functionalities.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto pt-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-sky-400/20 bg-[#08152d] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                >
                  {tech}
                </span>
              ))}
              {!expanded && hiddenTechCount > 0 && (
                <span className="rounded-md border border-indigo-400/25 bg-indigo-400/10 px-2 py-1 font-mono text-[11px] text-indigo-300">
                  +{hiddenTechCount} more
                </span>
              )}
            </div>

            {hasExtraDetails && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-white"
              >
                <span>{expanded ? 'Hide Details' : 'View More Details'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </InteractiveCard>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxImage, setLightboxImage] = useState(null)

  useEffect(() => {
    if (!lightboxImage) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxImage])

  const filtered = PROJECTS.filter((p) => matchesFilter(p, activeFilter))
  const featured = filtered.filter((p) => p.featured)
  const others = filtered.filter((p) => !p.featured)

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              04 · Selected Engineering Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Projects
            </h2>
          </div>

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1 rounded-xl border border-sky-400/20 bg-slate-900/75 p-1"
          >
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-sky-400 to-cyan-300"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {featured.length > 0 && (
          <div className="grid gap-6 lg:grid-cols-2">
            {featured.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                isFullWidth={Boolean(project.highlightFullWidth) && activeFilter === 'all'}
                onOpenLightbox={setLightboxImage}
              />
            ))}
          </div>
        )}

        {others.length > 0 && (
          <div className={`${featured.length > 0 ? 'mt-6' : ''} grid gap-6 lg:grid-cols-2`}>
            {others.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                idx={featured.length + idx}
                onOpenLightbox={setLightboxImage}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox modal for inspecting topologies & photos */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#050b18] p-2 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close preview"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#050b18]/85 text-white transition-colors hover:border-cyan-300 hover:text-cyan-300"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                className="max-h-[82vh] w-auto rounded-xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

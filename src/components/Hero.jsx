import { motion } from 'framer-motion'
import {
  ArrowDownRight,
  ChevronDown,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { PROFILE } from '../data/portfolioData'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-14"
    >
      {/* Subtle hero focal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_40%,rgba(14,165,233,0.16),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Text column */}
          <div className="order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-sky-950/60 px-3.5 py-1.5 text-xs font-medium tracking-wide text-cyan-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
              <span>{PROFILE.headline} · {PROFILE.location}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {PROFILE.displayName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-2 font-mono text-xs font-medium tracking-wider text-slate-400 sm:text-sm"
            >
              {PROFILE.fullName}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-4 text-lg font-medium text-sky-300 sm:text-xl"
            >
              {PROFILE.degree} in Network Technology · {PROFILE.institution}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 lg:mx-0"
            >
              Focused on enterprise network design, routing and switching protocols, network
              security, and infrastructure troubleshooting—building resilient digital systems
              complemented by ongoing Cisco CCNA (200-301) training.
            </motion.p>

            {/* Primary CTAs — clean 3-column grid on desktop/tablet */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3 lg:mx-0"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-400/35"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href={PROFILE.cv.href}
                download={PROFILE.cv.fileName}
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 backdrop-blur-sm transition-colors hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-white"
              >
                <Download className="h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
                Download CV
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/30 bg-slate-900/60 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-colors hover:border-cyan-300/60 hover:bg-sky-950/60 hover:text-white"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social / profile links — organized 4-tile bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mx-auto mt-5 grid max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4 lg:mx-0"
            >
              <a
                href={PROFILE.contact.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/20 bg-slate-900/65 px-3 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <GithubIcon className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.contact.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/20 bg-slate-900/65 px-3 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <LinkedinIcon className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.contact.emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/20 bg-slate-900/65 px-3 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/20 bg-slate-900/65 px-3 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-cyan-300" />
                <span>WhatsApp</span>
              </a>
            </motion.div>
          </div>

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
          >
            <div className="relative">
              {/* Outer subtle orbital ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2rem] border border-dashed border-sky-400/20"
              />
              <div className="portrait-ring relative h-72 w-72 overflow-hidden rounded-[1.75rem] bg-slate-900 sm:h-80 sm:w-80 lg:h-[370px] lg:w-[345px]">
                <img
                  src={PROFILE.images.heroPortrait}
                  alt="Ravindu Induwara (K.G.R.I. Nishshanka) — Network Technology Undergraduate"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                  fetchPriority="high"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050b18]/80 via-[#050b18]/20 to-transparent"
                />
              </div>

              {/* Compact technical badges */}
              <div className="glass-panel absolute -bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 sm:left-5 sm:right-5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-300" />
                  <span className="truncate">CCNA 200-301 · In Progress</span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-sky-300">
                  <MapPin className="h-3.5 w-3.5" />
                  LK
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="mt-14 hidden justify-center lg:flex">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1 text-xs font-medium tracking-wider text-slate-400 transition-colors hover:text-cyan-300"
          >
            <span className="font-mono uppercase">Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  )
}

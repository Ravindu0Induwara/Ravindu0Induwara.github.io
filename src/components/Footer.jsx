import { Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { NAV_LINKS, PROFILE } from '../data/portfolioData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-sky-400/15 bg-[#040914]/80 py-10 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-base font-bold text-white">{PROFILE.displayName}</p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-400">{PROFILE.fullName}</p>
            <p className="mt-1 text-xs text-slate-400">
              {PROFILE.headline} · {PROFILE.institution}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.contact.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.emailHref}
              aria-label="Email K.G.R.I.Nishshanka"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.contact.phoneHref}
              aria-label="Call K.G.R.I.Nishshanka"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/20 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          © {CURRENT_YEAR} {PROFILE.displayName} ({PROFILE.fullName}). All rights reserved.
        </p>
      </div>
    </footer>
  )
}

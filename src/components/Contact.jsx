import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  UserCheck,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { PROFILE, REFEREES } from '../data/portfolioData'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [gmailUrl, setGmailUrl] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject.'
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${form.subject.trim()}`)
    const mailBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.contact.email
    )}&su=${mailSubject}&body=${mailBody}`

    setGmailUrl(composeUrl)
    window.open(composeUrl, '_blank', 'noopener,noreferrer')
    setStatus('Gmail has been opened with your message pre-filled. Please review and click Send in Gmail.')
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      setCopiedEmail(false)
    }
  }

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            06 · Get In Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Contact
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Open to networking internships, collaborative IT projects, and professional
            connections. Reach out directly via email, phone, WhatsApp, or GitHub.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-white">Direct Channels</h3>

              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-400/15 bg-slate-900/50 p-3.5">
                  <a
                    href={PROFILE.contact.emailHref}
                    className="flex min-w-0 items-center gap-3 text-sm text-slate-200 hover:text-cyan-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="truncate">{PROFILE.contact.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/20 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <a
                  href={PROFILE.contact.phoneHref}
                  className="flex items-center gap-3 rounded-xl border border-sky-400/15 bg-slate-900/50 p-3.5 text-sm text-slate-200 transition-colors hover:border-cyan-400/35 hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{PROFILE.contact.phoneDisplay}</span>
                </a>

                <a
                  href={PROFILE.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-sky-400/15 bg-slate-900/50 p-3.5 text-sm text-slate-200 transition-colors hover:border-cyan-400/35 hover:text-cyan-300"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>WhatsApp · {PROFILE.contact.whatsappDisplay}</span>
                </a>

                <a
                  href={PROFILE.contact.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-sky-400/15 bg-slate-900/50 p-3.5 text-sm text-slate-200 transition-colors hover:border-cyan-400/35 hover:text-cyan-300"
                >
                  <GithubIcon className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>GitHub · {PROFILE.contact.githubLabel}</span>
                </a>

                <a
                  href={PROFILE.contact.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-sky-400/15 bg-slate-900/50 p-3.5 text-sm text-slate-200 transition-colors hover:border-cyan-400/35 hover:text-cyan-300"
                >
                  <LinkedinIcon className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>LinkedIn · {PROFILE.contact.linkedinLabel}</span>
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-sky-400/10 bg-slate-900/35 p-3.5 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-400/80" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-bold text-white">Send a Message</h3>
              <p className="mt-1 text-xs text-slate-400">
                Submitting validates your message and opens Gmail pre-filled to{' '}
                <span className="text-sky-300">{PROFILE.contact.email}</span>.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-sky-400/20 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-sky-400/20 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Internship opportunity, project collaboration..."
                  className="w-full rounded-xl border border-sky-400/20 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-xl border border-sky-400/20 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-400/35 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Compose Email
              </button>

              {status && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-4 py-3 text-xs leading-relaxed text-cyan-200"
                >
                  <p>{status}</p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {gmailUrl && (
                      <a
                        href={gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-cyan-300 underline underline-offset-2 hover:text-white"
                      >
                        Open Gmail Compose
                      </a>
                    )}
                    <a
                      href={`mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
                        `[Portfolio Inquiry] ${form.subject.trim()}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
                      )}`}
                      className="text-slate-300 underline underline-offset-2 hover:text-white"
                    >
                      Use default mail app instead
                    </a>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>

        {/* Academic Referees from CV */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-white">
            <UserCheck className="h-4 w-4 text-cyan-300" />
            <h3>Academic Referees</h3>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {REFEREES.map((ref) => (
              <article key={ref.name} className="glass-panel rounded-2xl p-5">
                <h4 className="font-display text-base font-bold text-white">{ref.name}</h4>
                <p className="mt-0.5 text-xs font-medium text-sky-300">{ref.role}</p>
                <p className="mt-1 text-xs text-slate-400">
                  {ref.department} · {ref.organization}
                </p>
                <div className="mt-3 space-y-1 text-xs text-slate-300">
                  <p>
                    <span className="text-slate-500">Email: </span>
                    {ref.emails.join(' / ')}
                  </p>
                  <p>
                    <span className="text-slate-500">Contact: </span>
                    {ref.phones.join(' / ')}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

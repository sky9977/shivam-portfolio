import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, ArrowUpRight, CheckCircle2, Globe, Loader2, Mail, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { isDev, profile } from '../data/profile'
import { validateContact, type ContactErrors, type ContactValues } from '../lib/validate'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { ContactButton } from './ContactButton'
import heart from '../assets/deadpool/deadpool-heart.webp'
import { FadeIn } from './FadeIn'
import { Narrator } from './Narrator'
import { SlideReveal } from './SlideReveal'

const FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY?.trim() ?? ''
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'not-connected'

const empty: ContactValues = { name: '', email: '', subject: '', message: '' }

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = 'text',
  textarea,
  autoComplete,
}: {
  id: keyof ContactValues
  label: string
  value: string
  error?: string
  onChange: (id: keyof ContactValues, v: string) => void
  type?: string
  textarea?: boolean
  autoComplete?: string
}) {
  const cls = `peer w-full rounded-2xl border bg-ink/70 px-4 pb-3 pt-6 text-base text-bone outline-none transition-colors placeholder-transparent focus:border-blood ${
    error ? 'border-blood' : 'border-white/10 hover:border-white/25'
  }`
  const common = {
    id,
    name: id,
    value,
    placeholder: label,
    'aria-invalid': !!error,
    'aria-describedby': error ? `${id}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(id, e.target.value),
  }
  return (
    <div className="relative">
      {textarea ? <textarea {...common} rows={5} className={`${cls} resize-y`} /> : <input {...common} type={type} autoComplete={autoComplete} className={cls} />}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-xs font-semibold uppercase tracking-wider text-ash transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-blood-light"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-error`} role="alert" className="mt-1.5 pl-1 text-sm text-blood-light" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function ContactForm() {
  const [values, setValues] = useState<ContactValues>(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const onChange = (id: keyof ContactValues, v: string) => {
    const next = { ...values, [id]: v }
    setValues(next)
    if (touched) setErrors(validateContact(next))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTouched(true)
    const errs = validateContact(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    if (!FORM_KEY) {
      setStatus('not-connected')
      return
    }
    // Honeypot: bots fill hidden fields, people don't.
    if ((e.currentTarget.elements.namedItem('botcheck') as HTMLInputElement | null)?.checked) return
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY,
          from_name: `${profile.brand}.DEV portfolio`,
          subject: `Portfolio: ${values.subject}`,
          name: values.name,
          email: values.email,
          message: values.message,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { success?: boolean }
      if (!res.ok || !data.success) throw new Error('send failed')
      setStatus('sent')
      setValues(empty)
      setTouched(false)
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative space-y-4 p-5 sm:p-8" aria-label="Contact form">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Your name" value={values.name} error={errors.name} onChange={onChange} autoComplete="name" />
        <Field id="email" label="Your email" type="email" value={values.email} error={errors.email} onChange={onChange} autoComplete="email" />
      </div>
      <Field id="subject" label="Subject" value={values.subject} error={errors.subject} onChange={onChange} />
      <Field id="message" label="Message" textarea value={values.message} error={errors.message} onChange={onChange} />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      {!FORM_KEY && (
        <p className="flex items-start gap-2 rounded-2xl border border-comic/30 bg-comic/5 p-3 text-sm text-comic">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            Heads up: this form isn&apos;t connected to an inbox yet, so messages can&apos;t be sent from here.
            {profile.email ? ' Please use the email button instead.' : ' Please reach out through the links on this page.'}
            {isDev && ' (Dev: set VITE_WEB3FORMS_KEY in .env — see README.)'}
          </span>
        </p>
      )}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <ContactButton type="submit" disabled={status === 'sending'} icon={status === 'sending' ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </ContactButton>
        <div aria-live="polite" className="text-sm">
          {status === 'sent' && (
            <p className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 size={16} aria-hidden /> Message sent — thanks! I&apos;ll get back to you.
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 text-blood-light">
              <AlertTriangle size={16} aria-hidden /> Couldn&apos;t send right now. Please try again in a moment.
            </p>
          )}
          {status === 'not-connected' && (
            <p className="flex items-center gap-2 text-comic">
              <AlertTriangle size={16} aria-hidden /> Not sent — the form isn&apos;t connected yet.
            </p>
          )}
        </div>
      </div>
    </form>
  )
}

export function Contact() {
  const links = [
    { show: !!profile.email, href: `mailto:${profile.email}`, label: 'Email me', sub: profile.email, icon: <Mail size={18} />, todo: 'email' },
    { show: !!profile.github, href: profile.github, label: 'GitHub', sub: profile.github.replace(/^https?:\/\/(www\.)?/, ''), icon: <GithubIcon />, external: true, todo: 'GitHub URL' },
    { show: !!profile.linkedin, href: profile.linkedin, label: 'LinkedIn', sub: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), icon: <LinkedinIcon />, external: true, todo: 'LinkedIn URL' },
    { show: true, href: profile.swipitUrl, label: 'Swipit', sub: 'swipit.in', icon: <Globe size={18} />, external: true, todo: '' },
  ]

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="contact-title">
      <div className="halftone absolute -left-40 top-20 h-[420px] w-[420px] rounded-full opacity-25 [mask-image:radial-gradient(circle,black,transparent_70%)]" aria-hidden />
      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-blood/15 blur-[140px]" aria-hidden />
      <div className="container-x relative">
        <p className="eyebrow">
          <span className="text-ash">08</span>
          <span className="h-px w-8 bg-blood" aria-hidden />
          Contact
        </p>
        <h2 id="contact-title" className="heading-xl mt-4 max-w-6xl">
          <SlideReveal delay={0.1}>
            Let&apos;s build <span className="text-gradient">something</span> together.
          </SlideReveal>
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <FadeIn>
            <p className="text-lg leading-relaxed text-ash">
              I&apos;m always interested in connecting with developers, founders, creators, and people who love building meaningful things.
            </p>
            <ul className="mt-8 space-y-3">
              {links.map((l) =>
                l.show ? (
                  <li key={l.label}>
                    <motion.a
                      href={l.href}
                      {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      whileHover={{ x: 6 }}
                      className="group flex min-h-[64px] items-center gap-4 rounded-2xl border border-white/10 bg-ink-2/75 px-5 py-3 backdrop-blur-md transition-colors hover:border-blood"
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 transition-colors group-hover:bg-blood group-hover:text-white">{l.icon}</span>
                      <span className="flex-1">
                        <span className="block font-display text-lg font-bold">{l.label}</span>
                        <span className="block truncate text-sm text-ash">{l.sub}</span>
                      </span>
                      <ArrowUpRight size={18} className="text-ash transition-colors group-hover:text-blood-light" aria-hidden />
                    </motion.a>
                  </li>
                ) : isDev ? (
                  <li key={l.label} className="flex min-h-[64px] items-center gap-4 rounded-2xl border border-dashed border-comic/40 px-5 py-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-ash">{l.icon}</span>
                    <span className="flex-1">
                      <span className="block font-display text-lg font-bold text-ash">{l.label}</span>
                      <span className="block text-sm text-comic">TODO: add your {l.todo} in src/data/profile.ts</span>
                    </span>
                  </li>
                ) : null,
              )}
            </ul>
            <div className="relative mt-10 flex items-end gap-2">
              <img
                src={heart}
                alt="Deadpool making a heart shape with his hands"
                width={620}
                height={614}
                loading="lazy"
                decoding="async"
                className="dance-groove w-44 [mask-image:linear-gradient(to_bottom,black_70%,transparent)] sm:w-56"
              />
              <div className="mb-20">
                <Narrator rotate={-2}>Feel the love. Go on, say hi. He replies faster than his code compiles.</Narrator>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

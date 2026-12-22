import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { danceBreak } from '../data/danceBreak'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { Logo } from './Navbar'

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  const year = new Date().getFullYear()
  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink/80 pt-16 backdrop-blur-md">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo className="text-3xl sm:text-4xl" />
            <p className="mt-3 font-display text-sm font-bold uppercase tracking-[0.25em] text-ash">Designed &amp; built by {profile.name}.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium text-ash transition-colors hover:text-bone">
                {l.label}
              </a>
            ))}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-ash hover:text-bone">
                <GithubIcon size={14} /> GitHub
              </a>
            )}
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-ash hover:text-bone">
                <LinkedinIcon size={14} /> LinkedIn
              </a>
            )}
          </nav>
        </div>
      </div>

      <p aria-hidden className="stroke-text pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display font-black uppercase leading-[0.8]" style={{ fontSize: 'clamp(4rem, 22vw, 22rem)' }}>
        {profile.brand}
      </p>

      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-white/10 pb-24 pt-6 text-sm text-ash sm:flex-row">
        <div className="text-center sm:text-left">
          <p>© {year} {profile.name}. Built with maximum effort.</p>
          <p className="mt-1 text-xs text-ash/70">
            Background clip: {danceBreak.title}, Marvel Studios, via{' '}
            <a href={danceBreak.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-bone">
              {danceBreak.source}
            </a>
            . All rights belong to their owners.
          </p>
        </div>
        <motion.button
          type="button"
          onClick={toTop}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-5 py-2 font-display font-bold uppercase tracking-wider text-bone hover:border-blood"
        >
          Back to top <ArrowUp size={16} aria-hidden />
        </motion.button>
      </div>
    </footer>
  )
}

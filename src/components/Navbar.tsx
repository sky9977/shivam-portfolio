import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import { profile } from '../data/profile'

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'contact', label: 'Contact' },
]
const sectionIds = ['home', 'about', 'education', 'skills', 'projects', 'hackathons', 'learning', 'contact']
const navFor: Record<string, string> = { education: 'about', learning: 'hackathons' }

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#home" className={`group font-display text-xl font-black tracking-tight sm:text-2xl ${className}`} aria-label={`${profile.brand}.DEV — back to top`}>
      <span className="dance-sway">{profile.brand}</span>
      <span className="text-blood transition-colors group-hover:text-bone">.DEV</span>
    </a>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeRaw = useActiveSection(sectionIds)
  const active = navFor[activeRaw] ?? activeRaw

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-white/10 bg-ink/75 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <nav className="container-x flex h-16 items-center justify-between sm:h-20" aria-label="Main">
          <Logo />
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active === l.id ? 'text-white' : 'text-ash hover:text-bone'
                  }`}
                >
                  {active === l.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-blood/90" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu size={20} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-ink md:hidden"
            initial={{ clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="halftone pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full opacity-40" aria-hidden />
            <div className="container-x flex h-16 items-center justify-between">
              <Logo />
              <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-white/15" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <ul className="container-x mt-8 flex flex-1 flex-col gap-2">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 py-2 font-display text-[clamp(2rem,11vw,3rem)] font-black uppercase ${active === l.id ? 'text-blood' : 'text-bone'}`}
                  >
                    <span className="text-sm font-bold text-ash">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

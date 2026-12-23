import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import portrait from '../assets/shivam-portrait.jpg'
import { profile } from '../data/profile'
import { CodeCard } from './CodeCard'
import { ContactButton } from './ContactButton'
import { DeadpoolMascot } from './DeadpoolMascot'
import { Narrator } from './Narrator'
import { ResumeHint } from './ResumeViewer'

const ease = [0.22, 1, 0.36, 1] as const
// React 18 only knows the lowercase attribute name
const highPriority = { fetchpriority: 'high' } as Record<string, string>

function MaskWord({ children, delay, className = '' }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: '110%', rotate: 6 }}
        animate={{ y: '0%', rotate: 0 }}
        transition={{ duration: 1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

function HeroPhoto() {
  return (
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px]">
      <div className="dance-bob relative">
        <div className="relative rotate-[2deg] overflow-hidden rounded-[28px] border-[3px] border-bone bg-ink-2 shadow-[12px_12px_0_0_#E11D2E] transition-transform duration-500 hover:rotate-0">
          <img
            src={portrait}
            alt="Shivam standing outdoors in a black suit, smiling, with tropical plants behind him"
            width={760}
            height={1349}
            {...highPriority}
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-[50%_18%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" aria-hidden />
          <div className="dance-flash pointer-events-none absolute inset-0 bg-blood opacity-0" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 max-w-[62%] p-4 sm:p-5 xl:max-w-[46%]">
            <p className="font-display text-2xl font-black uppercase leading-none sm:text-3xl">{profile.name}</p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-ash">CSE · {profile.college}</p>
          </div>
        </div>
      </div>

      {/* Founder sticker */}
      <motion.a
        href={profile.swipitUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Founder of Swipit — open swipit.in"
        className="absolute -right-5 -top-6 h-24 w-24 sm:-right-8 sm:h-28 sm:w-28"
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 12 }}
        transition={{ delay: 1.1, type: 'spring', stiffness: 220, damping: 12 }}
        whileHover={{ rotate: -6, scale: 1.08 }}
      >
        <span className="dance-pop absolute inset-0 grid place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full drop-shadow-[3px_3px_0_#0C0C0C]" aria-hidden>
            <polygon
              fill="#FACC15"
              stroke="#0C0C0C"
              strokeWidth="3"
              points="50,2 60,22 82,12 76,35 98,42 79,56 92,76 69,76 66,98 50,84 34,98 31,76 8,76 21,56 2,42 24,35 18,12 40,22"
            />
          </svg>
          <span className="relative text-center font-display text-[11px] font-black uppercase leading-tight text-ink sm:text-xs">
            Founder
            <br />@ Swipit
          </span>
        </span>
      </motion.a>

      <motion.div
        className="absolute -bottom-14 -right-16 hidden xl:block"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8, ease }}
      >
        <CodeCard />
      </motion.div>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-12%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2])

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 sm:pt-28" aria-label="Introduction">

      <div className="container-x relative z-10 grid flex-1 items-center gap-14 pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
        <motion.div style={{ y: textY, opacity: fade }} className="relative">
          <motion.p
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-ash backdrop-blur sm:text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blood opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blood" />
            </span>
            BTech CSE · {profile.college}
          </motion.p>

          <h1 className="heading-xl" aria-label={`Hey, I'm ${profile.name}.`}>
            <MaskWord delay={0.4}>Hey,</MaskWord> <MaskWord delay={0.5}>I&apos;m</MaskWord>
            <br />
            <MaskWord delay={0.65} className="text-gradient dance-sway pr-2">
              {profile.brand}.
            </MaskWord>
          </h1>

          <motion.p
            className="mt-6 max-w-xl font-display text-lg font-bold uppercase tracking-wide text-bone sm:text-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease }}
          >
            Building ideas into <span className="text-blood-light">digital experiences.</span>
          </motion.p>
          <motion.p
            className="mt-4 max-w-xl text-base leading-relaxed text-ash sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease }}
          >
            First-year Computer Science student at {profile.college}, aspiring software developer, and Founder of{' '}
            <a href={profile.swipitUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-bone underline decoration-blood decoration-2 underline-offset-4 hover:text-blood-light">
              Swipit
            </a>
            .
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25, ease }}
          >
            <ContactButton href="#projects" magnetic icon={<ArrowUpRight size={18} />}>
              Explore my work
            </ContactButton>
            <ContactButton href="#contact" variant="ghost" magnetic>
              Let&apos;s connect
            </ContactButton>
          </motion.div>

          <motion.div className="mt-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.45 }}>
            <ResumeHint />
          </motion.div>

          {/* Chibi Deadpool: under the buttons on phones/tablets, between the columns on wide screens */}
          <motion.div
            className="mt-6 flex items-end gap-2 sm:gap-3 xl:absolute xl:right-[-50px] xl:top-full xl:z-20 xl:mt-0 xl:flex-row-reverse"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5, ease }}
          >
            <DeadpoolMascot className="w-[120px] sm:w-[150px]" />
            <Narrator label="Deadpool" rotate={-3} className="mb-12 max-w-[220px] sm:max-w-[250px]">
              Yes, that&apos;s really him. Nice suit, but mine&apos;s redder.
            </Narrator>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: photoY }} className="relative pb-6 lg:pb-0">
          <HeroPhoto />
        </motion.div>
      </div>

      <a href="#about" className="relative z-10 mx-auto mb-2 hidden flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-ash hover:text-bone md:flex xl:hidden" aria-label="Scroll to About section">
        Scroll
        <motion.span animate={reduce ? {} : { y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown size={16} />
        </motion.span>
      </a>
    </section>
  )
}

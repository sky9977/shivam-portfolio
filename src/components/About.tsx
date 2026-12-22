import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { Briefcase, GraduationCap, Target } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { FadeIn } from './FadeIn'
import { Narrator } from './Narrator'
import { SectionHeading } from './SectionHeading'

const lead = `Hey! I'm ${profile.name}, a first-year BTech Computer Science student at ${profile.college} with a strong interest in software development and building technology-driven products.`

const rest = [
  "I'm currently exploring programming, web development, and problem-solving while working on practical ideas and projects.",
  'Alongside my academic journey, I\'m also the Founder of Swipit, where I get to explore the world of building products and turning ideas into something meaningful.',
  'I enjoy learning by building, experimenting with new technologies, participating in hackathons, and collaborating with people who love creating things.',
  "I'm at the beginning of my development journey, and I'm excited about everything there is to learn and build.",
]

function Char({ ch, progress, range }: { ch: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return <motion.span style={{ opacity }}>{ch}</motion.span>
}

/** Lights up the lead paragraph one character at a time as you scroll. */
function RevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  const total = text.length
  let idx = 0
  return (
    <p ref={ref} className="font-display text-2xl font-bold leading-snug sm:text-3xl lg:text-[2.6rem] lg:leading-[1.15]" aria-label={text}>
      {words.map((w, wi) => {
        const chars = w.split('').map((c) => {
          const start = idx / total
          idx += 1
          return <Char key={idx} ch={c} progress={scrollYProgress} range={[start, Math.min(1, start + 8 / total)]} />
        })
        idx += 1 // the space
        return (
          <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
            {chars}
            {wi < words.length - 1 && '\u00A0'}
          </span>
        )
      })}
    </p>
  )
}

const cards = [
  {
    icon: GraduationCap,
    label: 'Education',
    title: profile.college,
    text: `${profile.degree} · ${profile.branch} · ${profile.year}`,
  },
  {
    icon: Briefcase,
    label: 'Current role',
    title: 'Founder, Swipit',
    text: 'Building a product from idea to live website at swipit.in.',
    href: profile.swipitUrl,
  },
  {
    icon: Target,
    label: 'Career interest',
    title: 'Software Development',
    text: 'Building useful products and practical software that solves real-world problems.',
  },
]

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32" aria-labelledby="about-title">
      <div className="halftone-soft absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" aria-hidden />
      <div className="container-x">
        <SectionHeading index="01" eyebrow="About" title={<span id="about-title">A little about <span className="text-blood">me</span></span>} />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <RevealText text={lead} />
            <div className="mt-10 space-y-5 text-base leading-relaxed text-ash sm:text-lg">
              {rest.map((p, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <p>{p}</p>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <FadeIn direction="left">
              <div className="card relative overflow-hidden p-6 sm:p-7">
                <div className="halftone absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-50" aria-hidden />
                <p className="eyebrow">TL;DR</p>
                <p className="mt-3 font-display text-2xl font-extrabold uppercase leading-tight sm:text-3xl">
                  Student by day.
                  <br />
                  <span className="text-blood">Founder</span> by night.
                  <br />
                  Learner always.
                </p>
              </div>
            </FadeIn>
            {cards.map((c, i) => {
              const body = (
                <motion.div
                  whileHover={{ y: -6, rotate: i % 2 ? 0.6 : -0.6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="card group flex gap-5 p-6 transition-colors hover:border-blood/60"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blood/15 text-blood-light transition-colors group-hover:bg-blood group-hover:text-white">
                    <c.icon size={22} aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ash">{c.label}</p>
                    <p className="mt-1 font-display text-xl font-bold">{c.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ash">{c.text}</p>
                  </div>
                </motion.div>
              )
              return (
                <FadeIn key={c.label} direction="left" delay={0.1 + i * 0.1}>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.title} — open swipit.in`} className="block rounded-3xl">
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </FadeIn>
              )
            })}
            <div className="pt-2">
              <Narrator rotate={2}>Plot twist: he&apos;s honest about being a beginner. On the internet. Wild.</Narrator>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

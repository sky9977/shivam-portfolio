import { motion, useScroll, useTransform } from 'framer-motion'
import { BookOpen, Code2, Cpu, GraduationCap, Hourglass } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { FadeIn } from './FadeIn'
import { Narrator } from './Narrator'
import { SectionHeading } from './SectionHeading'

const focus = [
  { icon: Code2, text: 'Learning to program — starting with Python' },
  { icon: Cpu, text: 'Computer science fundamentals' },
  { icon: BookOpen, text: 'Practical, project-based development' },
]

export function Education() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="education" className="relative py-24 sm:py-32" aria-labelledby="education-title">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Education"
          title={<span id="education-title">My learning <span className="stroke-text">journey</span></span>}
        />

        <div ref={ref} className="relative mx-auto max-w-4xl pl-10 sm:pl-16">
          {/* timeline rail */}
          <div className="absolute bottom-0 left-[11px] top-0 w-[2px] bg-white/10 sm:left-[23px]" aria-hidden />
          <motion.div style={{ scaleY: lineScale }} className="absolute bottom-0 left-[11px] top-0 w-[2px] origin-top bg-gradient-to-b from-blood via-blood to-comic sm:left-[23px]" aria-hidden />

          <ol className="space-y-12">
            <li className="relative">
              <span className="absolute -left-10 top-6 grid h-6 w-6 place-items-center sm:-left-16 sm:h-12 sm:w-12" aria-hidden>
                <span className="absolute h-full w-full animate-ping rounded-full bg-blood/40" />
                <span className="relative grid h-6 w-6 place-items-center rounded-full border-2 border-ink bg-blood text-white sm:h-12 sm:w-12">
                  <GraduationCap className="h-3 w-3 sm:h-5 sm:w-5" />
                </span>
              </span>
              <FadeIn>
                <article className="card relative overflow-hidden p-6 sm:p-10">
                  <div className="halftone absolute -bottom-16 -right-16 h-56 w-56 rounded-full opacity-30" aria-hidden />
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-blood px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Currently pursuing</span>
                    <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ash">{profile.year}</span>
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-black uppercase leading-none sm:text-5xl">{profile.college}</h3>
                  <p className="mt-3 text-lg font-semibold text-bone sm:text-xl">{profile.degree}</p>
                  <p className="text-ash">{profile.branch}</p>
                  <p className="mt-6 max-w-2xl leading-relaxed text-ash">
                    My first year is all about foundations: learning to think like a programmer, understanding how computers and software work under the hood, and putting
                    it into practice by actually building things.
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                    {focus.map((f) => (
                      <li key={f.text} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-ink/60 p-4 text-sm">
                        <f.icon size={18} className="mt-0.5 shrink-0 text-blood-light" aria-hidden />
                        {f.text}
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            </li>

            <li className="relative">
              <span className="absolute -left-10 top-5 grid h-6 w-6 place-items-center rounded-full border-2 border-dashed border-white/30 bg-ink sm:-left-16 sm:h-12 sm:w-12" aria-hidden>
                <Hourglass className="h-3 w-3 text-ash sm:h-5 sm:w-5" />
              </span>
              <FadeIn delay={0.1}>
                <div className="rounded-3xl border border-dashed border-white/15 p-6 sm:p-8">
                  <p className="font-display text-xl font-bold uppercase text-ash">Next chapters</p>
                  <p className="mt-2 text-ash">Still being written — one semester at a time.</p>
                </div>
              </FadeIn>
            </li>
          </ol>
          <div className="mt-10 flex justify-end">
            <Narrator rotate={-2}>Graduation year? CGPA? He&apos;s a first-year. Let the man study.</Narrator>
          </div>
        </div>
      </div>
    </section>
  )
}

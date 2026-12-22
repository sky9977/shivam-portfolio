import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills'
import type { Skill, SkillLevel } from '../data/types'
import { FadeIn } from './FadeIn'
import { Narrator } from './Narrator'
import { SectionHeading } from './SectionHeading'

const badge: Record<SkillLevel, { cls: string; label: string }> = {
  Familiar: { cls: 'bg-blood text-white', label: 'Familiar' },
  Learning: { cls: 'border border-dashed border-comic text-comic', label: 'Learning' },
  Interest: { cls: 'border border-white/20 text-ash', label: 'Interest' },
}

function LevelBadge({ level }: { level: SkillLevel }) {
  const b = badge[level]
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${b.cls}`}>
      {level === 'Learning' && (
        <span className="relative flex h-1.5 w-1.5" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-comic opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-comic" />
        </span>
      )}
      {b.label}
    </span>
  )
}

function SkillCard({ skill, i }: { skill: Skill; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative flex gap-4 rounded-2xl border border-white/10 bg-ink/60 p-4 backdrop-blur-sm transition-colors hover:border-blood/60 hover:bg-ink/80"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-bone transition-all duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:bg-blood group-hover:text-white">
        <skill.icon size={20} aria-hidden />
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-display text-lg font-bold leading-tight">{skill.name}</h4>
          <LevelBadge level={skill.level} />
        </div>
        <p className="mt-1 text-sm leading-relaxed text-ash">{skill.note}</p>
      </div>
    </motion.li>
  )
}

/** A real example of the level I'm at: recursion in Python. */
function PythonSnippet() {
  return (
    <figure className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-ink">
      <figcaption className="border-b border-white/10 px-4 py-2 font-mono text-[11px] text-ash">practice.py</figcaption>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-xs leading-relaxed text-bone">
        <span className="text-blood-light">def</span> <span className="text-sky-accent">factorial</span>(n):{'\n'}
        {'    '}<span className="text-blood-light">if</span> n &lt;= 1:{'\n'}
        {'        '}<span className="text-blood-light">return</span> 1{'\n'}
        {'    '}<span className="text-blood-light">return</span> n * factorial(n - 1){'\n'}
        {'\n'}
        <span className="text-ash"># recursion: see recursion</span>
      </pre>
    </figure>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32" aria-labelledby="skills-title">
      <div className="absolute left-1/2 top-1/3 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blood/10 blur-[140px]" aria-hidden />
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title={<span id="skills-title">Tech stack <span className="text-blood">&amp;</span> skills</span>}
          intro="An honest map of where I am right now — what I'm comfortable with, what I'm actively learning, and what I'm curious about."
        />

        <FadeIn className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ash">
          <span className="flex items-center gap-2"><LevelBadge level="Familiar" /> comfortable with the basics</span>
          <span className="flex items-center gap-2"><LevelBadge level="Learning" /> learning right now</span>
          <span className="flex items-center gap-2"><LevelBadge level="Interest" /> areas I&apos;m curious about</span>
        </FadeIn>

        <div className="grid gap-5 lg:grid-cols-3">
          {skillGroups.map((g, gi) => (
            <FadeIn key={g.title} delay={gi * 0.08} className={gi % 2 ? 'lg:col-span-2' : ''}>
              <div className="card h-full p-6 sm:p-8">
                <div className="mb-6 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-black uppercase sm:text-3xl">{g.title}</h3>
                  <span className="text-right text-sm text-ash">{g.blurb}</span>
                </div>
                <ul className={`grid gap-3 ${gi % 2 ? 'sm:grid-cols-2' : ''}`}>
                  {g.skills.map((s, i) => (
                    <SkillCard key={s.name} skill={s} i={i} />
                  ))}
                </ul>
                {g.title === 'Programming' && <PythonSnippet />}
              </div>
            </FadeIn>
          ))}
        </div>
        <div className="mt-10">
          <Narrator rotate={-2}>Notice the lack of fake &ldquo;95% JavaScript&rdquo; bars? You&apos;re welcome.</Narrator>
        </div>
      </div>
    </section>
  )
}

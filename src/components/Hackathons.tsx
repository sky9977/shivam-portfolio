import { motion } from 'framer-motion'
import { CalendarDays, MapPin, Users } from 'lucide-react'
import { hackathons } from '../data/hackathons'
import type { Hackathon } from '../data/types'
import { DevNote } from './DevNote'
import { Narrator } from './Narrator'
import { SectionHeading } from './SectionHeading'

function HackathonCard({ h, i }: { h: Hackathon; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60, rotate: i % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group card flex h-full flex-col p-4 transition-shadow duration-300 hover:shadow-[8px_8px_0_0_#E11D2E] sm:p-5"
      aria-labelledby={`h-${h.id}`}
    >
      <div className="flex flex-1 flex-col px-1 pb-1 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ash">{h.category}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-blood/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blood-light">
            <Users size={12} aria-hidden /> {h.participation}
          </span>
        </div>
        <h3 id={`h-${h.id}`} className="mt-4 font-display text-2xl font-black uppercase leading-tight">{h.name}</h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ash">
          {h.date ? (
            <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} aria-hidden /> {h.date}</span>
          ) : (
            <DevNote>add date</DevNote>
          )}
          {h.location && <span className="inline-flex items-center gap-1.5"><MapPin size={14} aria-hidden /> {h.location}</span>}
        </div>
        <p className="mt-4 leading-relaxed text-ash">{h.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {h.takeaways.map((t) => (
            <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs">{t}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}

export function Hackathons() {
  return (
    <section id="hackathons" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="hackathons-title">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blood/60 to-transparent" aria-hidden />
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Hackathons & Events"
          title={<span id="hackathons-title">Building, collaborating <span className="text-blood">&amp;</span> learning</span>}
          intro="I enjoy taking part in hackathons: collaborating with other builders, exploring new ideas, and learning how technology can solve practical problems."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {hackathons.map((h, i) => (
            <HackathonCard key={h.id} h={h} i={i} />
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Narrator rotate={-1.5}>Trophies listed: zero. Lessons learned: plenty. That&apos;s the honest scoreboard.</Narrator>
        </div>
      </div>
    </section>
  )
}

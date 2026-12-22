import { motion } from 'framer-motion'
import { learning } from '../data/skills'
import type { LearningItem } from '../data/types'
import { SectionHeading } from './SectionHeading'

const statusCls: Record<LearningItem['status'], string> = {
  Practising: 'text-blood-light border-blood/40 bg-blood/10',
  Exploring: 'text-comic border-comic/40 bg-comic/10',
  'Up next': 'text-ash border-white/15 bg-white/5',
  Ongoing: 'text-sky-accent border-sky-accent/30 bg-sky-accent/10',
}

export function Learning() {
  return (
    <section id="learning" className="relative py-24 sm:py-32" aria-labelledby="learning-title">
      <div className="container-x">
        <SectionHeading index="06" eyebrow="What I'm learning" title={<span id="learning-title">Currently <span className="text-gradient">exploring</span></span>} />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[28px] border border-white/10 bg-ink-2/80 shadow-2xl backdrop-blur-md"
        >
          {/* dashboard title bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-ink/60 px-5 py-3 font-mono text-xs text-ash sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-blood" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-comic" aria-hidden />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30" aria-hidden />
              <span className="ml-3">~/shivam/learning</span>
            </div>
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              status: compiling…
            </span>
          </div>

          <ul className="grid divide-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {learning.map((item, i) => (
              <motion.li
                key={item.topic}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.5 }}
                className="group relative border-b border-white/10 p-5 transition-colors hover:bg-white/[0.03] sm:border-r sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 transition-colors group-hover:bg-blood group-hover:text-white">
                    <item.icon size={18} aria-hidden />
                  </span>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${statusCls[item.status]}`}>{item.status}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-tight">{item.topic}</h3>
                <p className="mt-1 text-sm text-ash">{item.detail}</p>
                {/* activity pulse, not a fake percentage */}
                <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/5" aria-hidden>
                  <motion.div
                    className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-blood to-transparent"
                    animate={{ x: ['-100%', '300%'] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
                  />
                </div>
              </motion.li>
            ))}
          </ul>

          <div className="flex flex-col items-start justify-between gap-2 px-5 py-6 sm:flex-row sm:items-center sm:px-6">
            <p className="font-mono text-sm text-ash">
              <span className="text-blood-light">$</span> echo &quot;motto&quot;
            </p>
            <p className="font-display text-xl font-extrabold uppercase sm:text-2xl">
              Learning every day. Building one project at a time.
              <span className="ml-1 inline-block h-5 w-2.5 translate-y-0.5 animate-blink bg-blood" aria-hidden />
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

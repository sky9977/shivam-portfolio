import { motion } from 'framer-motion'
import { profile } from '../data/profile'

/** Hand-drawn previews for projects that don't have screenshots yet. Labelled as illustrations. */

function Label({ text }: { text: string }) {
  return (
    <span className="absolute left-4 top-4 z-10 rounded-full border border-white/15 bg-ink/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-ash backdrop-blur">
      {text}
    </span>
  )
}

export function StockSyncVisual() {
  const bars = [62, 40, 78, 30, 90, 55, 70]
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(circle_at_70%_20%,rgba(225,29,46,0.25),transparent_60%)] p-6 pt-14">
      <Label text="Concept illustration" />
      <div className="grid h-full grid-cols-5 gap-3">
        <div className="col-span-3 flex flex-col rounded-2xl border border-white/10 bg-ink/70 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ash">Inventory</p>
          <div className="mt-auto flex h-32 items-end gap-2">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                className={`flex-1 rounded-t-md ${i === 4 ? 'bg-blood' : 'bg-white/15'}`}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </div>
        </div>
        <div className="col-span-2 flex flex-col gap-3">
          <div className="rounded-2xl border border-blood/50 bg-blood/10 p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-blood-light">AI suggestion</p>
            <p className="mt-1 text-xs leading-snug text-bone">Restock item #5 — demand rising</p>
          </div>
          <div className="flex-1 rounded-2xl border border-white/10 bg-ink/70 p-3">
            <svg viewBox="0 0 100 50" className="h-full w-full" aria-hidden>
              <motion.path
                d="M0 40 L15 34 L30 37 L45 22 L60 26 L75 12 L100 6"
                fill="none"
                stroke="#E11D2E"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="140"
                initial={{ strokeDashoffset: 140 }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4 }}
              />
            </svg>
          </div>
          <div className="rounded-2xl border border-white/10 bg-ink/70 p-3 text-[11px] text-ash">Checkout · Razorpay</div>
        </div>
      </div>
    </div>
  )
}

export function LabourVisual() {
  const left = ['Syllabus', 'Theory', 'Exams']
  const right = ['Cloud', 'AI tools', 'Teamwork']
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_80%,rgba(250,204,21,0.15),transparent_55%)] p-6 pt-14">
      <Label text="Concept illustration" />
      <div className="relative flex w-full max-w-md items-center justify-between">
        <div className="space-y-2">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-ash">Curriculum</p>
          {left.map((t) => (
            <div key={t} className="rounded-lg border border-white/15 bg-ink/80 px-3 py-1.5 text-xs">{t}</div>
          ))}
        </div>
        <motion.div
          className="mx-3 flex flex-1 flex-col items-center"
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', delay: 0.3 }}
        >
          <svg viewBox="0 0 120 80" className="w-full" aria-hidden>
            <circle cx="45" cy="40" r="30" fill="rgba(245,245,245,0.08)" stroke="rgba(245,245,245,0.4)" />
            <circle cx="75" cy="40" r="30" fill="rgba(225,29,46,0.15)" stroke="#E11D2E" />
            <text x="60" y="44" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FACC15">GAP?</text>
          </svg>
          <p className="mt-1 text-center text-[10px] font-semibold uppercase tracking-wider text-comic">Find &amp; close the gap</p>
        </motion.div>
        <div className="space-y-2 text-right">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-ash">Industry needs</p>
          {right.map((t) => (
            <div key={t} className="rounded-lg border border-blood/40 bg-blood/10 px-3 py-1.5 text-xs">{t}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function PortfolioVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6 pt-14">
      <Label text="This website" />
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-white/15 bg-ink shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-blood" />
          <span className="h-2 w-2 rounded-full bg-comic" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="ml-2 flex-1 rounded bg-white/5 px-2 py-0.5 text-[9px] text-ash">{profile.brand.toLowerCase()}.dev</span>
        </div>
        <div className="grid-lines relative grid grid-cols-5 gap-3 p-5">
          <div className="col-span-3">
            <p className="font-display text-[22px] font-black uppercase leading-none">Hey, I&apos;m</p>
            <p className="text-gradient font-display text-[28px] font-black uppercase leading-none">{profile.brand}.</p>
            <div className="mt-3 h-1.5 w-3/4 rounded bg-white/15" />
            <div className="mt-1.5 h-1.5 w-1/2 rounded bg-white/10" />
            <div className="mt-3 flex gap-2">
              <span className="h-4 w-14 rounded-full bg-blood" />
              <span className="h-4 w-12 rounded-full border border-white/20" />
            </div>
          </div>
          <div className="col-span-2 flex items-center justify-center">
            <motion.div
              className="h-16 w-16 rounded-lg border-2 border-blood"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

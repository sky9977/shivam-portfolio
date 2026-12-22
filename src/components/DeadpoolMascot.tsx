import { motion, useReducedMotion } from 'framer-motion'
import chibi from '../assets/deadpool/deadpool-chibi.webp'
import { useDance } from '../lib/dance'

/** Chibi Deadpool. Floats when idle, grooves while the background video plays. */
export function DeadpoolMascot({ className = '' }: { className?: string }) {
  const { dancing } = useDance()
  const reduce = useReducedMotion()
  return (
    <div className={`group block shrink-0 ${className}`}>
      <motion.span
        className="block"
        animate={reduce || dancing ? { y: 0 } : { y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="dance-groove block">
          <img
            src={chibi}
            alt="Chibi-style cartoon Deadpool holding a katana"
            width={480}
            height={604}
            loading="lazy"
            decoding="async"
            className="w-full drop-shadow-[0_12px_20px_rgba(225,29,46,0.35)]"
          />
        </span>
      </motion.span>
      <span className="mx-auto -mt-2 block h-3 w-2/3 rounded-[50%] bg-blood/30 blur-[3px]" aria-hidden />
    </div>
  )
}

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * A comic-book caption where a cheeky narrator breaks the fourth wall.
 * Purely decorative flavour text.
 */
export function Narrator({
  children,
  className = '',
  rotate = -2,
  label = 'Deadpool',
}: {
  children: ReactNode
  className?: string
  rotate?: number
  label?: string
}) {
  return (
    <motion.aside
      aria-label={`${label}'s note`}
      className={`relative inline-block max-w-xs border-2 border-ink bg-comic px-4 py-3 text-ink shadow-[5px_5px_0_0_#0C0C0C] ${className}`}
      initial={{ opacity: 0, scale: 0.6, rotate: rotate * 4 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 260, damping: 14 }}
    >
      <span className="block font-display text-[10px] font-black uppercase tracking-[0.25em] opacity-70">{label}</span>
      <span className="block font-display text-sm font-extrabold italic leading-snug sm:text-[15px]">{children}</span>
    </motion.aside>
  )
}

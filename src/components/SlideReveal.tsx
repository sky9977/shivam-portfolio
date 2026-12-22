import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'

const ease = [0.76, 0, 0.24, 1] as const

/**
 * Comic "swipe" reveal: a red bar slides across, and the content appears behind it.
 * The wrapper watches the viewport (the bar itself starts clipped out of view).
 * With reduced motion the bar stays hidden and the text simply appears.
 */
export function SlideReveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const text: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.01, delay: delay + 0.42 } },
  }
  const bar: Variants = {
    hidden: { x: '-105%' },
    show: { x: ['-105%', '0%', '0%', '105%'], transition: { duration: 0.95, delay, times: [0, 0.42, 0.55, 1], ease } },
  }
  return (
    <motion.span
      className={`relative inline-block overflow-hidden align-bottom ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
    >
      <motion.span className="block" variants={text}>
        {children}
      </motion.span>
      <motion.span aria-hidden className="absolute inset-y-[6%] left-0 w-full -skew-x-6 bg-blood shadow-[6px_0_0_0_#FACC15]" variants={bar} />
    </motion.span>
  )
}

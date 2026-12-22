import { useScroll, useSpring } from 'framer-motion'

/** Smoothed 0 → 1 progress of the whole page, for the top progress bar. */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll()
  return useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
}

import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

interface FadeInProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  delay?: number
  direction?: Direction
  distance?: number
  once?: boolean
}

const offset = (d: Direction, n: number) =>
  ({ up: { y: n }, down: { y: -n }, left: { x: n }, right: { x: -n }, none: {} })[d]

/** Reveals its children when they scroll into view. */
export function FadeIn({ children, delay = 0, direction = 'up', distance = 40, once = true, ...rest }: FadeInProps) {
  return (
    <motion.div
      initial={{ opacity: 0, ...offset(direction, distance) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

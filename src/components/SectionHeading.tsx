import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { SlideReveal } from './SlideReveal'

interface Props {
  eyebrow: string
  index: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
}

export function SectionHeading({ eyebrow, index, title, intro, align = 'left' }: Props) {
  const center = align === 'center'
  return (
    <div className={`mb-12 sm:mb-16 ${center ? 'mx-auto text-center' : ''}`}>
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-ash">{index}</span>
        <span className="h-px w-8 bg-blood" aria-hidden />
        {eyebrow}
      </motion.p>
      <h2 className="heading-lg mt-4">
        <SlideReveal delay={0.1}>{title}</SlideReveal>
      </h2>
      {intro && (
        <motion.p
          className={`mt-6 max-w-2xl text-base leading-relaxed text-ash sm:text-lg ${center ? 'mx-auto' : ''}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {intro}
        </motion.p>
      )}
    </div>
  )
}

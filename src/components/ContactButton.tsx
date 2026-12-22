import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Magnetic } from './Magnetic'

type Variant = 'primary' | 'ghost' | 'light'

interface ContactButtonProps {
  href?: string
  onClick?: () => void
  children: ReactNode
  icon?: ReactNode
  variant?: Variant
  external?: boolean
  magnetic?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  ariaLabel?: string
}

const styles: Record<Variant, string> = {
  primary: 'bg-blood text-white comic-shadow-sm hover:bg-blood-light',
  ghost: 'border border-white/20 bg-white/[0.03] text-bone hover:border-blood hover:text-white backdrop-blur',
  light: 'bg-bone text-ink hover:bg-white',
}

/** The one button used everywhere: a link when `href` is given, a <button> otherwise. */
export function ContactButton({
  href,
  onClick,
  children,
  icon,
  variant = 'primary',
  external,
  magnetic = false,
  type = 'button',
  disabled,
  className = '',
  ariaLabel,
}: ContactButtonProps) {
  const cls = `group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-bold uppercase tracking-wider transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base ${styles[variant]} ${className}`
  const motionProps = { whileHover: { scale: disabled ? 1 : 1.04 }, whileTap: { scale: disabled ? 1 : 0.96 } }
  const inner = (
    <>
      <span>{children}</span>
      {icon && <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">{icon}</span>}
    </>
  )
  const el = href ? (
    <motion.a
      href={href}
      className={cls}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...motionProps}
    >
      {inner}
    </motion.a>
  ) : (
    <motion.button type={type} onClick={onClick} disabled={disabled} className={cls} aria-label={ariaLabel} {...motionProps}>
      {inner}
    </motion.button>
  )
  return magnetic ? <Magnetic>{el}</Magnetic> : el
}

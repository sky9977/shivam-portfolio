import type { ReactNode } from 'react'
import { isDev } from '../data/profile'

/** A reminder that only shows while running `npm run dev` — never on the live site. */
export function DevNote({ children }: { children: ReactNode }) {
  if (!isDev) return null
  return (
    <span className="inline-flex items-center gap-1 rounded border border-dashed border-comic/60 bg-comic/10 px-2 py-0.5 font-mono text-[11px] text-comic">
      TODO: {children}
    </span>
  )
}

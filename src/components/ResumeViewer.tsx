import { AnimatePresence, motion } from 'framer-motion'
import { Download, FileText, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'

export const RESUME_URL = '/Shivam-Kumar-Resume.pdf'
const OPEN_EVENT = 'open-resume'

/** Ask the resume pop-up to open (used by the hint in the hero). */
export const openResume = () => window.dispatchEvent(new Event(OPEN_EVENT))

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null
  if (!el) return false
  return el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)
}

/** Press R anywhere (except while typing) to see the resume; Esc or R again closes it. */
export function ResumeViewer() {
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<HTMLElement | null>(null)

  const show = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null
    setOpen(true)
  }, [])
  const hide = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return hide()
      if (e.key.toLowerCase() !== 'r' || e.metaKey || e.ctrlKey || e.altKey || e.repeat || isTyping(e.target)) return
      e.preventDefault()
      setOpen((o) => {
        if (!o) lastFocus.current = document.activeElement as HTMLElement | null
        return !o
      })
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_EVENT, show)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_EVENT, show)
    }
  }, [show, hide])

  // lock page scroll while open, focus the close button, give focus back afterwards
  useEffect(() => {
    if (!open) {
      lastFocus.current?.focus?.()
      return
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 p-3 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={hide}
          role="dialog"
          aria-modal="true"
          aria-label="Shivam's resume"
        >
          <motion.div
            className="flex h-full max-h-[94vh] w-full max-w-[860px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-ink-2 shadow-2xl"
            initial={{ y: 40, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 30, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
              <FileText size={18} className="text-blood-light" aria-hidden />
              <span className="font-display text-sm font-bold uppercase tracking-wider">Resume</span>
              <span className="hidden text-xs text-ash sm:inline">Press R or Esc to close</span>
              <div className="ml-auto flex items-center gap-2">
                <a
                  href={RESUME_URL}
                  download
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-blood px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-blood-light"
                >
                  <Download size={14} aria-hidden /> Download
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={hide}
                  aria-label="Close resume"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-ash hover:border-blood hover:text-bone"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <iframe src={`${RESUME_URL}#view=FitH&toolbar=0`} title="Shivam Kumar resume (PDF)" className="w-full flex-1 bg-white" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Small hint under the hero buttons. Keyboard devices: "Press R"; phones: opens the PDF directly. */
export function ResumeHint() {
  const hasKeyboard = useMediaQuery('(hover: hover) and (pointer: fine)')
  const cls = 'inline-flex items-center gap-2 text-sm text-ash transition-colors hover:text-bone'
  if (!hasKeyboard) {
    return (
      <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={cls}>
        <FileText size={15} className="text-blood-light" aria-hidden /> View my resume
      </a>
    )
  }
  return (
    <button type="button" onClick={openResume} className={cls}>
      Press
      <kbd className="grid h-6 min-w-6 place-items-center rounded-md border border-white/25 bg-white/10 px-1.5 font-mono text-xs font-bold text-bone shadow-[0_2px_0_0_rgba(255,255,255,0.15)]">R</kbd>
      to view my resume
    </button>
  )
}

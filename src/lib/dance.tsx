import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

/**
 * Play/pause for the background video, shared by the floating button and chibi Deadpool.
 * `dancing` is true while the video is actually playing; the Deadpool mascots groove along.
 */
interface PlayerControls {
  play: () => void
  pause: () => void
}

interface DanceState {
  dancing: boolean
  setDancing: (v: boolean) => void
  toggle: () => void
  /** Goes up each time someone presses play before the player exists (e.g. reduced-motion visitors). */
  playRequest: number
  registerControls: (c: PlayerControls | null) => void
}

const DanceContext = createContext<DanceState>({
  dancing: false,
  setDancing: () => {},
  toggle: () => {},
  playRequest: 0,
  registerControls: () => {},
})

export function DanceProvider({ children }: { children: ReactNode }) {
  const [dancing, setDancing] = useState(false)
  const [playRequest, setPlayRequest] = useState(0)
  const controls = useRef<PlayerControls | null>(null)

  const registerControls = useCallback((c: PlayerControls | null) => {
    controls.current = c
  }, [])

  const toggle = useCallback(() => {
    if (dancing) {
      controls.current?.pause()
      setDancing(false)
    } else if (controls.current) {
      controls.current.play()
    } else {
      setPlayRequest((n) => n + 1)
    }
  }, [dancing])

  useEffect(() => {
    document.documentElement.dataset.dance = dancing ? 'on' : 'off'
  }, [dancing])

  const value = useMemo(() => ({ dancing, setDancing, toggle, playRequest, registerControls }), [dancing, toggle, playRequest, registerControls])
  return <DanceContext.Provider value={value}>{children}</DanceContext.Provider>
}

export const useDance = () => useContext(DanceContext)

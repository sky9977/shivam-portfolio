import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { danceBreak } from '../data/danceBreak'
import { useDance } from '../lib/dance'
import { loadYouTube, YT_STATE, type YTPlayer } from '../lib/youtube'

const { start: BG_START, end: BG_END } = danceBreak.background

/**
 * The dance clip, muted and looping, behind the whole site.
 * Clear at the top of the page, darker and softer behind the reading sections.
 * The floating button (and chibi Deadpool) play/pause it through the dance context.
 * Visitors who prefer reduced motion or have Data Saver on get a still frame until they press play.
 */
export function BackgroundVideo() {
  const reduce = useReducedMotion()
  const { setDancing, registerControls, playRequest } = useDance()
  const mount = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)

  const saveData = typeof navigator !== 'undefined' && (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
  const autoStart = !reduce && !saveData
  const enabled = autoStart || playRequest > 0

  const { scrollY } = useScroll()
  // clearest behind the hero, a little darker behind the other sections so text stays readable
  const shade = useTransform(scrollY, [0, 600], [0.12, 0.42])
  const filter = useTransform(scrollY, [0, 600], ['blur(0px) saturate(1.1)', 'blur(1.5px) saturate(0.95)'])

  useEffect(() => {
    if (!enabled) return
    let player: YTPlayer | null = null
    let loopTimer = 0
    let cancelled = false
    // start after the page has painted so the first load stays fast
    const delay = window.setTimeout(async () => {
      const YT = await loadYouTube().catch(() => null)
      if (!YT || cancelled || !mount.current) return
      const el = document.createElement('div')
      mount.current.replaceChildren(el)
      player = new YT.Player(el, {
        host: 'https://www.youtube-nocookie.com',
        videoId: danceBreak.videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          rel: 0,
          playsinline: 1,
          modestbranding: 1,
          start: BG_START,
        },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            const frame = e.target.getIframe()
            frame.tabIndex = -1
            frame.setAttribute('aria-hidden', 'true')
            frame.title = 'Background video'
            e.target.mute()
            e.target.playVideo()
            registerControls({ play: () => e.target.playVideo(), pause: () => e.target.pauseVideo() })
          },
          onStateChange: (e: { data: number; target: YTPlayer }) => {
            if (e.data === YT_STATE.PLAYING) {
              // wait out YouTube's own play/pause flash before fading the video in
              window.setTimeout(() => !cancelled && setStarted(true), 1200)
              setDancing(true)
            }
            if (e.data === YT_STATE.PAUSED) setDancing(false)
            if (e.data === YT_STATE.ENDED) e.target.seekTo(BG_START, true)
          },
        },
      })
      // loop just the dance section
      loopTimer = window.setInterval(() => {
        if (player && typeof player.getCurrentTime === 'function' && player.getCurrentTime() > BG_END) player.seekTo(BG_START, true)
      }, 1000)
    }, autoStart ? 900 : 0)
    return () => {
      cancelled = true
      window.clearTimeout(delay)
      window.clearInterval(loopTimer)
      registerControls(null)
      setDancing(false)
      player?.destroy()
    }
  }, [enabled, autoStart, registerControls, setDancing])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* still frame: shown until the video starts */}
      <img
        src={`https://i.ytimg.com/vi/${danceBreak.videoId}/hqdefault.jpg`}
        alt=""
        className={`absolute inset-0 h-full w-full scale-125 object-cover blur-sm transition-opacity duration-1000 ${started ? 'opacity-0' : 'opacity-50'}`}
      />
      {/* 16:9 box that always covers the screen; scaled up to crop letterbox bars and YouTube's title bar */}
      <motion.div
        ref={mount}
        initial={{ opacity: 0 }}
        animate={{ opacity: started ? 1 : 0 }}
        transition={{ duration: 1.2 }}
        style={{ filter }}
        className="absolute left-1/2 top-1/2 h-[max(100vh,56.25vw)] w-[max(100vw,177.78vh)] -translate-x-1/2 -translate-y-1/2 scale-[1.35] [&>iframe]:h-full [&>iframe]:w-full"
      />
      <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-ink" />
      {/* keeps the hero text readable on the left while the right side shows the video */}
      <div className="absolute inset-0 bg-ink/45 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink/90 lg:from-15% lg:via-ink/60 lg:via-45% lg:to-transparent lg:to-75%" />
      <div className="absolute inset-0 bg-gradient-to-br from-blood/20 via-transparent to-blood-dark/25 mix-blend-multiply" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(12,12,12,0.7)_100%)]" />
    </div>
  )
}

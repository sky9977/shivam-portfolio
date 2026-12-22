/** Minimal loader + types for the YouTube IFrame Player API. */
export interface YTPlayer {
  playVideo(): void
  mute(): void
  getCurrentTime(): number
  getIframe(): HTMLIFrameElement
  pauseVideo(): void
  seekTo(seconds: number, allowSeekAhead: boolean): void
  destroy(): void
}

interface YTNamespace {
  Player: new (el: HTMLElement, options: Record<string, unknown>) => YTPlayer
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

let loading: Promise<YTNamespace> | null = null

export function loadYouTube(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (loading) return loading
  loading = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prev?.()
      resolve(window.YT!)
    }
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.async = true
    s.onerror = () => {
      loading = null
      reject(new Error('YouTube API failed to load'))
    }
    document.head.appendChild(s)
  })
  return loading
}

/** YouTube player states we care about. */
export const YT_STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2 } as const

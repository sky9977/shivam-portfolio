import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const code = `const shivam = {
  role: "Founder @ Swipit",
  studying: "BTech CSE, 1st year",
  learning: ["Python", "React", "Git"],
  loop: "build → ship → learn",
};`

function highlight(line: string) {
  // tiny syntax colouring: strings, the `const` keyword and object keys
  const out: React.ReactNode[] = []
  const re = /("[^"]*"?)|(\bconst\b)|(\b[a-z]+(?=:))/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index))
    const cls = m[1] ? 'text-comic' : m[2] ? 'text-blood-light' : 'text-sky-accent'
    out.push(<span key={m.index} className={cls}>{m[0]}</span>)
    last = m.index + m[0].length
  }
  out.push(line.slice(last))
  return out
}

/** A small editor window that types out a code snippet about Shivam. */
export function CodeCard({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? code.length : 0)

  useEffect(() => {
    if (reduce) {
      setN(code.length)
      return
    }
    let id = 0
    const start = window.setTimeout(() => {
      id = window.setInterval(() => {
        setN((v) => {
          if (v >= code.length) {
            window.clearInterval(id)
            return v
          }
          return v + 1
        })
      }, 28)
    }, 1400)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(id)
    }
  }, [reduce])

  const shown = code.slice(0, n)
  return (
    <div className={`w-[270px] overflow-hidden rounded-2xl border border-white/10 bg-ink-2/90 text-left shadow-2xl backdrop-blur sm:w-[300px] ${className}`} aria-label="Code snippet describing Shivam" role="img">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-blood" />
        <span className="h-2.5 w-2.5 rounded-full bg-comic" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
        <span className="ml-2 font-mono text-[11px] text-ash">shivam.ts</span>
      </div>
      <pre className="min-h-[148px] px-4 py-3 font-mono text-[11px] leading-relaxed text-bone sm:text-xs" aria-hidden>
        {shown.split('\n').map((line, i, arr) => (
          <div key={i}>
            {highlight(line)}
            {i === arr.length - 1 && <span className="ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 animate-blink bg-blood" />}
          </div>
        ))}
      </pre>
    </div>
  )
}

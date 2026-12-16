"use client"

import { useEffect, useRef, useState } from "react"

type Speaker = "mod" | "priya" | "mark" | "lena" | "dev"

const PEOPLE: Record<Exclude<Speaker, "mod">, { name: string; meta: string; color: string }> = {
  priya: { name: "Priya", meta: "34 · nurse · two kids", color: "var(--sage)" },
  mark: { name: "Mark", meta: "52 · contractor", color: "var(--clay)" },
  lena: { name: "Lena", meta: "27 · grad student", color: "var(--ochre)" },
  dev: { name: "Dev", meta: "41 · IT manager", color: "var(--slate)" },
}

const SCRIPT: { who: Speaker; text: string }[] = [
  { who: "mod", text: "First reaction: fresh meal kits at $9.99 a serving. What comes to mind?" },
  { who: "priya", text: "Cheaper than takeout on a Tuesday. But only if my kids will actually eat it." },
  { who: "mark", text: "I cook most nights. At that price I'm paying someone to chop onions." },
  { who: "lena", text: "Too much every week. Maybe, if I could skip weeks without a penalty." },
  { who: "mod", text: "Lena, what would “no penalty” look like to you?" },
  { who: "lena", text: "Pause in one tap. No emails guilting me to come back." },
  { who: "dev", text: "Same. Every subscription I've cancelled, I cancelled because skipping was a hassle." },
]

const THEMES = [
  { label: "Skipping weeks must be easy", n: 3 },
  { label: "Fair price next to takeout", n: 2 },
  { label: "Needs family-friendly menus", n: 1 },
]

const VISIBLE = 4

export function SessionDemo() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)
  const [typing, setTyping] = useState<Speaker | null>(null)
  const [themes, setThemes] = useState(false)
  const [fading, setFading] = useState(false)
  const [running, setRunning] = useState(false)

  // Only animate while on screen.
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(SCRIPT.length)
      setThemes(true)
      return
    }
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)))

    const play = async () => {
      while (!cancelled) {
        setShown(0); setThemes(false); setFading(false); setTyping(null)
        await wait(600)
        for (let i = 0; i < SCRIPT.length && !cancelled; i++) {
          setTyping(SCRIPT[i].who)
          await wait(700 + SCRIPT[i].text.length * 14)
          if (cancelled) return
          setTyping(null)
          setShown(i + 1)
          await wait(500)
        }
        if (cancelled) return
        setThemes(true)
        await wait(5200)
        setFading(true)
        await wait(600)
      }
    }
    play()
    return () => { cancelled = true; timers.forEach(clearTimeout) }
  }, [running])

  const start = Math.max(0, shown - VISIBLE)
  const lines = SCRIPT.slice(start, shown).map((l, i) => ({ ...l, key: start + i }))

  return (
    <div
      ref={rootRef}
      className="relative rounded-[22px] bg-white/80 p-1.5 shadow-[0_1px_0_rgba(0,0,0,.04),0_30px_60px_-30px_rgba(23,22,28,.35)] ring-1 ring-[var(--rule)] backdrop-blur"
      aria-label="Example focus group session"
    >
      <div className="rounded-[18px] bg-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--rule)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="live-dot h-2 w-2 rounded-full bg-[var(--clay)]" />
            <span className="text-[13px] font-medium"><span className="hidden sm:inline">Focus group · </span>Meal-kit pricing</span>
          </div>
          <span className="rounded-full bg-[var(--paper)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[var(--ink-3)]">
            Example session
          </span>
        </div>

        {/* Participants */}
        <div className="flex gap-1.5 border-b border-[var(--rule)] px-5 py-3">
          {Object.entries(PEOPLE).map(([k, p]) => (
            <div
              key={k}
              className="flex items-center gap-1.5 rounded-full py-1 pl-1 pr-2.5 text-[12px] transition-colors duration-300"
              style={{ background: typing === k ? "var(--paper-2)" : "transparent" }}
            >
              <span
                className="grid h-5 w-5 place-items-center rounded-full text-[10px] font-semibold text-white"
                style={{ background: p.color }}
              >
                {p.name[0]}
              </span>
              <span className="text-[var(--ink-2)]">{p.name}</span>
            </div>
          ))}
        </div>

        {/* Transcript */}
        <div
          className="flex h-[300px] flex-col justify-end gap-3 overflow-hidden px-5 py-4 transition-opacity duration-500 [mask-image:linear-gradient(to_bottom,transparent,#000_22%)]"
          style={{ opacity: fading ? 0 : 1 }}
        >
          {lines.map((l) => (
            <Line key={l.key} who={l.who} text={l.text} />
          ))}
          <div className="h-5">
            {typing && (
              <div className="msg flex items-center gap-2 text-[12px] text-[var(--ink-3)]">
                <span className="typing flex gap-1" style={{ color: typing === "mod" ? "var(--accent)" : PEOPLE[typing].color }}>
                  <span /><span /><span />
                </span>
                {typing === "mod" ? "Moderator" : PEOPLE[typing].name} is typing
              </div>
            )}
          </div>
        </div>

        {/* Themes */}
        <div
          className="border-t border-[var(--rule)] px-5 py-4 transition-opacity duration-500"
          style={{ opacity: fading ? 0 : 1 }}
        >
          <div className="mb-3 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-[var(--ink-3)]">
            <span>Emerging themes</span>
            <span>{themes ? "4 participants" : "Listening…"}</span>
          </div>
          <div className="space-y-2.5">
            {THEMES.map((t, i) => (
              <div key={t.label} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 text-[13px]">
                <span className={themes ? "text-[var(--ink)]" : "text-[var(--ink-3)]"}>{t.label}</span>
                <span className="tabular-nums text-[var(--ink-3)]">{themes ? `${t.n} of 4` : "–"}</span>
                <div className="col-span-2 h-1 overflow-hidden rounded-full bg-[var(--paper-2)]">
                  <div
                    className="bar-fill h-full rounded-full bg-[var(--accent)]"
                    style={{ width: themes ? `${(t.n / 4) * 100}%` : "0%", transitionDelay: `${i * 150}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Line({ who, text }: { who: Speaker; text: string }) {
  if (who === "mod") {
    return (
      <div className="msg">
        <div className="mb-1 text-[11px] font-medium uppercase tracking-wider text-[var(--accent)]">Moderator</div>
        <p className="text-[14px] leading-snug text-[var(--ink)]">{text}</p>
      </div>
    )
  }
  const p = PEOPLE[who]
  return (
    <div className="msg flex gap-2.5">
      <span
        className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white"
        style={{ background: p.color }}
      >
        {p.name[0]}
      </span>
      <div>
        <div className="mb-0.5 text-[12px] text-[var(--ink-3)]">
          <span className="font-medium text-[var(--ink-2)]">{p.name}</span> · {p.meta}
        </div>
        <p className="text-[14px] leading-snug text-[var(--ink-2)]">{text}</p>
      </div>
    </div>
  )
}

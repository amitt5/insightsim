"use client"

import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from "react"

type RevealProps = {
  as?: ElementType
  delay?: number
  className?: string
  children: ReactNode
}

/** Fades and lifts its children in once they scroll into view. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in")
          io.disconnect()
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

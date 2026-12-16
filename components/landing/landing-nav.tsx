"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
]

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open ? "bg-[rgba(246,244,239,0.85)] shadow-[0_1px_0_var(--rule)] backdrop-blur-md" : ""
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-display text-[22px] tracking-tight">
          InsightSim<span className="text-[var(--accent)]">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login" className="px-3 text-sm text-[var(--ink-2)] transition-colors hover:text-[var(--ink)]">
            Log in
          </Link>
          <Link href="/contact" className="btn btn-primary !h-10 !px-4 text-sm">
            Request a demo
          </Link>
        </div>

        <button
          className="-mr-2 p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-[var(--rule)] px-6 pb-6 pt-2 md:hidden">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-[var(--rule)] py-3 text-[15px]">
              {l.label}
            </a>
          ))}
          <div className="mt-4 flex gap-2">
            <Link href="/login" className="btn btn-ghost flex-1 justify-center">Log in</Link>
            <Link href="/contact" className="btn btn-primary flex-1 justify-center">Request a demo</Link>
          </div>
        </div>
      )}
    </header>
  )
}

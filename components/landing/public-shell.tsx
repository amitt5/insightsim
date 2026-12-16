import type { ReactNode } from "react"
import { display } from "./fonts"
import { LandingNav } from "./landing-nav"

/** Paper background, display font and the landing nav for public pages. */
export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className={`landing ${display.variable} flex min-h-screen flex-col antialiased`}>
      <LandingNav />
      {children}
    </div>
  )
}

import type { ReactNode } from "react"
import { PublicShell } from "@/components/landing/public-shell"

export const metadata = {
  title: "Request a demo · InsightSim",
}

export default function ContactLayout({ children }: { children: ReactNode }) {
  return <PublicShell>{children}</PublicShell>
}

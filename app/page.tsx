import Link from "next/link"
import { Fraunces } from "next/font/google"
import { LandingNav } from "@/components/landing/landing-nav"
import { SessionDemo } from "@/components/landing/session-demo"
import { Reveal } from "@/components/landing/reveal"
import { CountUp } from "@/components/landing/count-up"

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["SOFT", "opsz"],
  display: "swap",
})

const STEPS = [
  {
    n: "01",
    title: "Plan",
    body: "Write a short brief. InsightSim drafts the discussion guide and builds participants that match your audience.",
  },
  {
    n: "02",
    title: "Simulate",
    body: "An AI moderator runs the focus group or interview and asks follow-ups as it goes. Add images to test concepts.",
  },
  {
    n: "03",
    title: "Validate",
    body: "Check findings against web sources with citations, or send the same interview to real people.",
  },
]

const FEATURES = [
  { title: "Participants who push back", body: "Personas with demographics, habits and attitudes. Build them once, reuse them across studies." },
  { title: "Follow-ups in real time", body: "The moderator probes vague answers the way a good human moderator would." },
  { title: "Show them the concept", body: "Upload ads, packaging or screens and hear how each participant reacts." },
  { title: "Local voices", body: "Country-specific models for studies across different markets." },
  { title: "Your research, built in", body: "Add past transcripts and reports so answers draw on what you already know." },
  { title: "Themes with sources", body: "Summaries, quotes and themes, checked against the web with citations." },
  { title: "Real people, same guide", body: "Send the interview to real respondents by text or voice, then compare." },
]

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    note: "To try it on a real project",
    cta: { label: "Start free", href: "/signup?plan=starter" },
    items: ["5 simulations a month", "6 AI personas a month", "5 active studies", "Email support"],
  },
  {
    name: "Professional",
    price: "Let's talk",
    note: "For researchers and insight teams",
    cta: { label: "Book a demo", href: "mailto:amit@insightsim.ai?subject=Professional%20Plan%20Demo%20Request" },
    items: [
      "100 simulations a month",
      "Unlimited studies and participants",
      "Stimulus images",
      "Summaries and themes",
      "Priority support and early features",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "For larger teams",
    cta: { label: "Contact us", href: "mailto:amit@insightsim.ai?subject=Enterprise%20Plan" },
    items: ["Unlimited everything", "Multiple users and team management", "Custom onboarding", "A dedicated account manager"],
  },
]

const FAQ = [
  {
    q: "Does this replace real research?",
    a: "No. Use it to rehearse: sharpen your guide, test hypotheses and spot weak questions before fieldwork. Then validate with real people, inside InsightSim or outside it.",
  },
  {
    q: "How are the AI participants created?",
    a: "Start from presets or describe your own with demographic, behavioural and attitudinal traits. Personas are saved and reusable across studies.",
  },
  {
    q: "Can I run interviews as well as focus groups?",
    a: "Yes. Run small-group discussions or one-to-one interviews, with an AI moderator or guiding the conversation yourself.",
  },
  {
    q: "How do I make results more realistic?",
    a: "Calibrate personas with transcripts or findings from past research. The more real data you add, the closer their answers get to real-world patterns.",
  },
  {
    q: "How is this different from a survey?",
    a: "Surveys give you structured answers. A simulation gives you a conversation: reactions, hesitations and ideas in context.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes. Starter is free and lets you run real simulations so you can judge the output yourself.",
  },
]

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--ink-3)]">{children}</p>
}

export default function LandingPage() {
  return (
    <div className={`landing ${display.variable} min-h-screen scroll-smooth antialiased`}>
      <LandingNav />

      <main>
        {/* ── Hero ── */}
        <section className="grain relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <p className="rise mb-6 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-[13px] text-[var(--ink-2)] ring-1 ring-[var(--rule)]" style={{ "--d": "0ms" } as React.CSSProperties}>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                AI focus groups and interviews
              </p>
              <h1 className="font-display rise text-[44px] leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[68px]" style={{ "--d": "80ms" } as React.CSSProperties}>
                Run the focus group{" "}
                <span className="relative inline-block italic text-[var(--accent)]">
                  before
                  <svg className="draw absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                    <path d="M2 9 C 50 2, 120 2, 198 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                you pay for one.
              </h1>
              <p className="rise mt-7 max-w-[30rem] text-lg leading-relaxed text-[var(--ink-2)]" style={{ "--d": "180ms" } as React.CSSProperties}>
                Test your discussion guide on AI participants that match your audience. Get themes and quotes in about an hour, then check them with real people.
              </p>
              <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--d": "280ms" } as React.CSSProperties}>
                <Link href="/signup" className="btn btn-primary">
                  Start free <Arrow />
                </Link>
                <a href="#how" className="btn btn-ghost">
                  See how it works
                </a>
              </div>
            </div>

            <div className="rise lg:pl-4" style={{ "--d": "350ms" } as React.CSSProperties}>
              <SessionDemo />
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section id="how" className="scroll-mt-16 border-t border-[var(--rule)] py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <Eyebrow>How it works</Eyebrow>
              <h2 className="font-display max-w-2xl text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">
                From brief to findings in one sitting.
              </h2>
            </Reveal>

            <Reveal className="relative mt-16">
              <div className="step-line absolute left-0 right-0 top-[7px] hidden h-px bg-[var(--ink)] md:block" />
              <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
                {STEPS.map((s, i) => (
                  <li key={s.n} className="relative">
                    <span
                      className="relative z-10 mb-8 hidden h-[15px] w-[15px] rounded-full border border-[var(--ink)] bg-[var(--paper)] md:block"
                      style={{ boxShadow: i === 2 ? "inset 0 0 0 3px var(--paper), inset 0 0 0 8px var(--accent)" : undefined }}
                    />
                    <div className="mb-3 flex items-baseline gap-3">
                      <span className="font-display text-sm italic text-[var(--ink-3)]">{s.n}</span>
                      <h3 className="font-display text-2xl tracking-tight">{s.title}</h3>
                    </div>
                    <p className="max-w-xs leading-relaxed text-[var(--ink-2)]">{s.body}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ── Features ── */}
        <section id="features" className="scroll-mt-16 bg-[var(--paper-2)] py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1fr_1.6fr]">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>What you get</Eyebrow>
              <h2 className="font-display text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">
                A research team that's ready at midnight.
              </h2>
              <p className="mt-6 max-w-sm leading-relaxed text-[var(--ink-2)]">
                Everything you need to rehearse a study, from the first persona to the final readout.
              </p>
            </Reveal>

            <ul className="border-t border-[var(--rule)]">
              {FEATURES.map((f, i) => (
                <Reveal as="li" key={f.title} delay={i * 50}>
                  <div className="feature-row relative grid grid-cols-[2.5rem_1fr] items-start gap-x-4 border-b border-[var(--rule)] py-6 md:grid-cols-[3rem_14rem_1fr]">
                    <span className="font-display pt-0.5 text-sm italic text-[var(--ink-3)]">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="text-[17px] font-medium">{f.title}</h3>
                    <p className="col-start-2 mt-1.5 leading-relaxed text-[var(--ink-2)] md:col-start-3 md:mt-0">{f.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Comparison ── */}
        <section className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <Eyebrow>Why rehearse</Eyebrow>
              <h2 className="font-display max-w-3xl text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">
                You get one shot at fieldwork. Spend it on the right questions.
              </h2>
            </Reveal>

            <div className="mt-16 grid overflow-hidden rounded-3xl ring-1 ring-[var(--rule)] md:grid-cols-2">
              <Reveal className="bg-white/50 p-8 md:p-12">
                <p className="text-sm font-medium text-[var(--ink-3)]">A traditional study</p>
                <p className="font-display mt-6 text-6xl tracking-tight text-[var(--ink-3)] md:text-7xl">
                  <CountUp to={21} />
                  <span className="text-3xl md:text-4xl"> days</span>
                </p>
                <p className="mt-2 text-[var(--ink-3)]">just to recruit</p>
                <ul className="mt-8 space-y-3 text-[var(--ink-2)]">
                  <li className="flex gap-3"><span className="text-[var(--ink-3)]">—</span>$3K–15K in recruitment costs</li>
                  <li className="flex gap-3"><span className="text-[var(--ink-3)]">—</span>Niche audiences are hard to reach</li>
                  <li className="flex gap-3"><span className="text-[var(--ink-3)]">—</span>No-shows and scheduling conflicts</li>
                  <li className="flex gap-3"><span className="text-[var(--ink-3)]">—</span>A weak question stays weak until the next study</li>
                </ul>
              </Reveal>
              <Reveal delay={120} className="bg-[var(--ink)] p-8 text-[var(--paper)] md:p-12">
                <p className="text-sm font-medium text-white/50">With InsightSim</p>
                <p className="font-display mt-6 text-6xl tracking-tight md:text-7xl">
                  ~<CountUp to={60} />
                  <span className="text-3xl md:text-4xl"> min</span>
                </p>
                <p className="mt-2 text-white/60">to first findings</p>
                <ul className="mt-8 space-y-3 text-white/80">
                  <li className="flex gap-3"><span className="text-[#a99cf5]">+</span>No recruitment costs to rehearse</li>
                  <li className="flex gap-3"><span className="text-[#a99cf5]">+</span>Any audience, any market</li>
                  <li className="flex gap-3"><span className="text-[#a99cf5]">+</span>Everyone shows up</li>
                  <li className="flex gap-3"><span className="text-[#a99cf5]">+</span>Fix the guide and run it again in minutes</li>
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Pricing ── */}
        <section id="pricing" className="scroll-mt-16 border-t border-[var(--rule)] py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow>Pricing</Eyebrow>
                <h2 className="font-display text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">Start free. Grow when it earns its place.</h2>
              </div>
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-3">
              {PLANS.map((p, i) => (
                <Reveal key={p.name} delay={i * 90}>
                  <div
                    className={`flex h-full flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
                      p.featured ? "bg-[var(--ink)] text-[var(--paper)]" : "bg-white/70 ring-1 ring-[var(--rule)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">{p.name}</h3>
                      {p.featured && (
                        <span className="rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
                          Most popular
                        </span>
                      )}
                    </div>
                    <p className="font-display mt-6 text-4xl tracking-tight">{p.price}</p>
                    <p className={`mt-1 text-sm ${p.featured ? "text-white/60" : "text-[var(--ink-3)]"}`}>{p.note}</p>
                    <ul className={`mt-8 flex-1 space-y-3 text-[15px] ${p.featured ? "text-white/85" : "text-[var(--ink-2)]"}`}>
                      {p.items.map((it) => (
                        <li key={it} className="flex gap-3">
                          <svg className={`mt-1 shrink-0 ${p.featured ? "text-[#a99cf5]" : "text-[var(--accent)]"}`} width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                            <path d="M2.5 7.5l3 3 6-7" />
                          </svg>
                          {it}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={p.cta.href}
                      className={`btn mt-10 justify-center ${p.featured ? "bg-[var(--paper)] text-[var(--ink)] hover:bg-white" : "btn-ghost"}`}
                    >
                      {p.cta.label} <Arrow />
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-5">
              <div className="flex flex-col justify-between gap-6 rounded-3xl bg-[var(--accent-soft)] p-8 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <h3 className="text-lg font-medium">Rather we run it for you?</h3>
                  <p className="mt-2 leading-relaxed text-[var(--ink-2)]">
                    Full-service research: we run the qualitative study in InsightSim, design a survey from what we find, validate it with real respondents and hand you a presentation-ready readout.
                  </p>
                </div>
                <a href="mailto:amit@insightsim.ai?subject=Full%20Service%20Research" className="btn btn-primary shrink-0">
                  Talk to us <Arrow />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="scroll-mt-16 bg-[var(--paper-2)] py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1fr_1.6fr]">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="font-display text-4xl leading-[1.08] tracking-[-0.02em] md:text-5xl">Fair questions.</h2>
              <p className="mt-6 max-w-sm leading-relaxed text-[var(--ink-2)]">
                Something else? <a href="/contact" className="underline decoration-[var(--rule)] underline-offset-4 hover:decoration-[var(--ink)]">Ask us directly.</a>
              </p>
            </Reveal>
            <div className="border-t border-[var(--rule)]">
              {FAQ.map((f, i) => (
                <Reveal key={f.q} delay={i * 40}>
                  <details className="group border-b border-[var(--rule)]">
                    <summary className="flex items-center justify-between gap-6 py-6 text-[17px] font-medium">
                      {f.q}
                      <svg className="plus shrink-0 text-[var(--ink-3)]" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                        <path d="M8 2v12M2 8h12" />
                      </svg>
                    </summary>
                    <p className="-mt-2 max-w-xl pb-6 leading-relaxed text-[var(--ink-2)]">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="grain relative overflow-hidden bg-[var(--ink)] py-28 text-[var(--paper)] md:py-36">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <Reveal>
              <h2 className="font-display mx-auto max-w-3xl text-5xl leading-[1.02] tracking-[-0.025em] md:text-7xl">
                Your next study, <span className="italic text-[#a99cf5]">rehearsed.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-md text-lg text-white/60">Free to start. Your first findings in about an hour.</p>
              <div className="mt-10 flex justify-center">
                <Link href="/signup" className="btn bg-[var(--paper)] text-[var(--ink)] hover:bg-white">
                  Start free <Arrow />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--ink)] text-white/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-8 text-sm md:flex-row">
          <span className="font-display text-lg text-white/80">
            InsightSim<span className="text-[#a99cf5]">.</span>
          </span>
          <div className="flex gap-6">
            <Link href="#" className="transition-colors hover:text-white">Privacy</Link>
            <Link href="#" className="transition-colors hover:text-white">Terms</Link>
            <Link href="/contact" className="transition-colors hover:text-white">Contact</Link>
          </div>
          <span>© {new Date().getFullYear()} InsightSim</span>
        </div>
      </footer>
    </div>
  )
}

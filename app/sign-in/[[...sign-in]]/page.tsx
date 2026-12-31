import { SignIn } from "@clerk/nextjs"
import { BrainCircuit, Share2, ScrollText } from "lucide-react"

const features = [
  {
    icon: BrainCircuit,
    title: "AI Architecture Generation",
    description: "Turn a prompt into a diagram of connected services.",
  },
  {
    icon: Share2,
    title: "Real-time Collaboration",
    description: "Follow live cursors and edit the same diagram together.",
  },
  {
    icon: ScrollText,
    title: "Instant Spec Generation",
    description: "Download a Markdown spec built from your diagram.",
  },
]

export default function SignInPage() {
  return (
    <main className="grid min-h-dvh bg-bg-base text-text-primary lg:grid-cols-2">
      <section className="hidden flex-col border-r border-border-default bg-bg-surface px-[3.75vw] py-[clamp(3.5rem,5.5vh,4rem)] text-[clamp(1rem,1.25vw,1.5rem)] lg:flex">
        <header className="flex items-center gap-[0.625em]">
          <span
            aria-hidden="true"
            className="grid size-[1.875em] place-items-center rounded-[38%] bg-accent-primary font-bold text-bg-base"
          >
            N
          </span>
          <span className="text-[0.875em] font-semibold tracking-tight">Nexora</span>
        </header>

        <div className="my-auto py-10">
          <h1 className="text-[2.15em] leading-[1.18] font-bold tracking-[-0.04em]">
            Design systems at the
            <br />
            speed of thought.
          </h1>
          <p className="mt-[1.25em] max-w-[24em] text-[0.9375em] leading-relaxed text-text-secondary">
            Describe your architecture in plain English. Nexora maps it to a
            shared canvas your whole team can refine in real time.
          </p>

          <ul className="mt-[3em] space-y-[1.75em]">
            {features.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-[1em]">
                <div className="grid size-[2.5em] shrink-0 place-items-center rounded-[38%] bg-accent-primary-dim text-accent-primary">
                  <Icon aria-hidden="true" className="size-[1.25em]" />
                </div>
                <div className="text-[0.8125em] leading-snug">
                  <h2 className="font-semibold tracking-tight">{title}</h2>
                  <p className="mt-[0.25em] text-text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <footer className="text-[0.75em] text-text-muted">
          © {new Date().getFullYear()} Nexora · Based on work by JavaScript Mastery
        </footer>
      </section>

      <div className="flex min-w-0 items-center justify-center px-4 py-8 sm:px-8">
        <SignIn
          appearance={{
            variables: {
              colorRing: "var(--color-accent-primary)",
              fontSize: "clamp(0.8125rem, 0.96vw, 1.125rem)",
              spacing: "clamp(0.9375rem, 1.25vw, 1.5rem)",
              borderRadius: "clamp(0.75rem, 0.94vw, 1.125rem)",
            },
            elements: {
              rootBox: {
                width: "100%",
                maxWidth: "clamp(25rem, 31.25vw, 37.5rem)",
              },
              cardBox: { width: "100%" },
              card: { paddingInline: "clamp(1.25rem, 3.125vw, 3.75rem)" },
              headerTitle: { letterSpacing: "-0.03em" },
              socialButtonsBlockButton: { minHeight: "2.75rem" },
              formFieldInput: {
                minHeight: "2.75rem",
                "@media (pointer: coarse)": { fontSize: "1rem" },
              },
              formButtonPrimary: { minHeight: "2.75rem", fontWeight: 600 },
            },
          }}
        />
      </div>
    </main>
  )
}

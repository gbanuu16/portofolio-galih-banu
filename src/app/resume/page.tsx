import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume and capabilities overview for ${siteConfig.name}.`,
};

const experienceItems = [
  {
    period: "2026 — Present",
    role: "Creative Technologist & AI Video Systems",
    company: "Independent Studio",
    bullets: [
      "Designed and shipped full-stack Next.js & TypeScript web platforms paired with custom motion systems.",
      "Built AI-native video pipelines automating rough cuts, beat pacing, and Remotion word-synced captions.",
    ],
  },
  {
    period: "2024 — 2025",
    role: "Software Engineer, Graphic & Motion Designer",
    company: "Freelance & Brand Collaborations",
    bullets: [
      "Crafted visual brand identities, editorial poster grids, and Figma component systems.",
      "Produced 60fps kinetic typography reels and short-form launch films for digital brands.",
    ],
  },
];

const skillMatrix = [
  {
    group: "Software Engineering",
    skills: ["TypeScript", "Next.js", "React 19", "Tailwind CSS v4", "Node.js", "Python", "PostgreSQL", "Redis"],
  },
  {
    group: "Graphic Design & Motion",
    skills: ["Brand Identity", "Editorial Typography", "Figma", "After Effects", "Illustrator", "Framer Motion", "Remotion"],
  },
  {
    group: "AI-Native Video Editing",
    skills: ["Google Veo", "DaVinci Resolve", "FFmpeg Pipelines", "Whisper Alignment", "Short-Form Pacing", "Color Grading"],
  },
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background px-4 pt-28 pb-24 sm:px-6 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-4xl space-y-12">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
                Curriculum Vitae
              </p>
              <h1 className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.86] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
                Resume<span className="text-[var(--color-accent)]">.</span>
              </h1>
            </div>
            <PrintResumeButton />
          </div>
          <p className="mt-6 text-base font-light text-white/65">
            {siteConfig.name} — {siteConfig.role} ({siteConfig.headline}) ·{" "}
            {siteConfig.location} · {siteConfig.email}
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="mb-6 font-mono text-xs tracking-[0.3em] text-[var(--color-accent-lime)] uppercase">
              Experience
            </h2>
            <div className="space-y-8">
              {experienceItems.map((item) => (
                <div
                  key={item.period}
                  className="border-b border-white/[0.06] pb-6 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-medium text-white">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs text-white/45">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-white/50">
                    {item.company}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm font-light text-white/70">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </MotionReveal>

        <MotionReveal delay={0.12}>
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="mb-6 font-mono text-xs tracking-[0.3em] text-[var(--color-accent-lime)] uppercase">
              Core Skills
            </h2>
            <div className="space-y-6">
              {skillMatrix.map((row) => (
                <div key={row.group}>
                  <h3 className="mb-3 text-sm font-medium text-white/80">
                    {row.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {row.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-white/75"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </MotionReveal>
      </div>
    </main>
  );
}

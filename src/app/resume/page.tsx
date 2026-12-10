import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume and capabilities overview for ${siteConfig.name}.`,
};

const skillMatrix = [
  {
    group: "Engineering",
    skills: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Node.js", "Python", "REST / GraphQL"],
  },
  {
    group: "Design & Motion",
    skills: ["Brand Identity", "Editorial Typography", "Figma", "After Effects", "Kinetic Motion", "Remotion"],
  },
  {
    group: "AI-Native Video",
    skills: ["AI Video Generation", "Automated Captioning", "Short-Form Pacing", "FFmpeg Pipelines", "Color Grading"],
  },
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background px-4 pt-28 pb-24 sm:px-6 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-4xl space-y-12">
        <MotionReveal>
          <p className="mb-5 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
            Curriculum Vitae
          </p>
          <h1 className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.86] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
            Resume<span className="text-[var(--color-accent)]">.</span>
          </h1>
          <p className="mt-6 text-base font-light text-white/60">
            {siteConfig.name} — {siteConfig.role} ({siteConfig.headline}).
            Replace this dummy template with your real experience &amp; PDF link
            when ready.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="mb-6 font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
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

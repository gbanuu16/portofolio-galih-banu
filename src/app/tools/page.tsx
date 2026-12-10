import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";

export const metadata: Metadata = {
  title: "Tools & Stack",
  description: `Software, design, motion, and AI-native video stack used by ${siteConfig.name}.`,
};

const toolGroups = [
  {
    category: "Software Engineering",
    items: [
      { name: "Next.js & React", note: "App Router, RSC, TypeScript UIs" },
      { name: "Tailwind CSS v4", note: "Design tokens & responsive layouts" },
      { name: "Node.js & Python", note: "APIs, automation scripts, media pipelines" },
      { name: "Git & Vercel", note: "Version control & edge deployment" },
    ],
  },
  {
    category: "Graphic Design",
    items: [
      { name: "Figma", note: "UI systems, layout prototypes, typography" },
      { name: "Adobe Illustrator", note: "Vector identity, logos & icons" },
      { name: "Adobe Photoshop", note: "Key visuals, retouching, compositing" },
    ],
  },
  {
    category: "Motion Graphics",
    items: [
      { name: "After Effects", note: "Kinetic type, compositing & reels" },
      { name: "Framer Motion & GSAP", note: "Interactive web micro-motion" },
      { name: "Remotion", note: "Programmatic React-to-video rendering" },
    ],
  },
  {
    category: "AI-Native Video Editing",
    items: [
      { name: "Google Veo & Generative Models", note: "B-roll & concept synthesis" },
      { name: "DaVinci Resolve / CapCut", note: "Color grading, pacing & final cut" },
      { name: "FFmpeg & Whisper", note: "Automated media processing & captions" },
    ],
  },
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-background px-4 pt-28 pb-24 sm:px-6 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-14">
        <MotionReveal>
          <p className="mb-5 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
            Stack &amp; Workflow
          </p>
          <h1 className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.86] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
            Tools<span className="text-[var(--color-accent)]">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-light text-white/60">
            The everyday tools powering my code, graphic systems, motion
            graphics, and AI-native video edits.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {toolGroups.map((group, idx) => (
            <MotionReveal key={group.category} delay={idx * 0.06}>
              <section className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
                <h2 className="mb-6 font-mono text-xs tracking-[0.28em] text-white/45 uppercase">
                  {group.category}
                </h2>
                <ul className="space-y-4">
                  {group.items.map((tool) => (
                    <li
                      key={tool.name}
                      className="flex flex-col gap-1 border-b border-white/[0.06] pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <span className="text-base font-medium text-white">
                        {tool.name}
                      </span>
                      <span className="text-sm font-light text-white/55">
                        {tool.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </MotionReveal>
          ))}
        </div>
      </div>
    </main>
  );
}

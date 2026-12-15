import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { ToolsShowcase } from "@/components/ToolsShowcase";

export const metadata: Metadata = {
  title: "Tools & Stack",
  description: `Software, design, motion, and AI-native video stack used by ${siteConfig.name}.`,
};

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-14">
        <MotionReveal>
          <p className="mb-5 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
            Stack &amp; Workflow
          </p>
          <h1 className="font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
            Tools<span className="text-[var(--color-accent)]">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-light text-white/60">
            The everyday tools powering my code, graphic systems, motion
            graphics, and AI-native video edits.
          </p>
        </MotionReveal>

        <ToolsShowcase />
      </div>
    </main>
  );
}

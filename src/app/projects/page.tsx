import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected works by ${siteConfig.name} across software engineering, graphic design, motion graphics, and AI-native video.`,
};

export default function ProjectsPage() {
  return (
    <section className="relative min-h-screen bg-background">
      {/* Editorial header */}
      <div className="relative px-4 pt-28 pb-16 sm:px-6 md:px-8 md:pt-36 md:pb-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 font-mono text-xs font-light tracking-[0.4em] text-white/40 uppercase">
            Selected Works
          </p>
          <h1 className="max-w-5xl font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.85] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl lg:text-9xl">
            Projects
            <span className="text-[var(--color-accent)]">.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed font-light text-white/60 sm:text-xl">
            A curated showcase by {siteConfig.name} spanning software
            engineering, visual identity, kinetic motion graphics, and AI-native
            video production.
          </p>
        </div>
      </div>

      {/* Editorial project grid */}
      <div className="relative px-4 pb-24 sm:px-6 md:px-8 lg:px-12">
        <div className="mx-auto max-w-[1600px]">
          <ProjectsShowcase />
        </div>
      </div>
    </section>
  );
}

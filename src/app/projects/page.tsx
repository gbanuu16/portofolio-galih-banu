import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects",
  description: `Selected works by ${siteConfig.name} across software engineering, graphic design, motion graphics, and AI-native video.`,
};

export default function ProjectsPage() {
  return (
    <section className="relative min-h-screen bg-transparent">
      {/* Editorial header */}
      <div className="relative px-4 pt-28 pb-14 sm:px-6 md:px-8 md:pt-36 md:pb-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p
            style={{ letterSpacing: "var(--tracking-eyebrow)" }}
            className="mb-6 font-mono text-xs font-light text-white/40 uppercase"
          >
            Selected Works
          </p>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1
                style={{
                  letterSpacing: "var(--tracking-display)",
                  lineHeight: "var(--leading-display)",
                }}
                className="max-w-5xl font-[family-name:var(--font-big-shoulders)] text-6xl font-extrabold text-white uppercase sm:text-7xl md:text-8xl lg:text-9xl"
              >
                Projects
                <span className="text-[var(--color-accent)]">.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-[1.618] font-light text-white/60 sm:text-xl">
                A curated showcase by {siteConfig.name} spanning software
                engineering, visual identity, kinetic motion graphics, and
                AI-native video production.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.behance.net/gbanu16"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-lime)]/45 bg-[var(--color-accent-lime)]/10 px-5 py-2.5 font-mono text-xs tracking-wider text-[var(--color-accent-lime)] uppercase transition-all hover:bg-[var(--color-accent-lime)] hover:text-black"
              >
                <span>Behance Gallery</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://www.youtube.com/@ai-zaman-now/videos"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs tracking-wider text-white/80 uppercase transition-all hover:border-white/40 hover:text-white"
              >
                <span>YouTube AI Edits</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial project grid (aligned cleanly to header container) */}
      <div className="relative px-4 pb-24 sm:px-6 md:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ProjectsShowcase />
        </div>
      </div>
    </section>
  );
}

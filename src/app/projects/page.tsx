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
      <div className="relative px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-14 md:px-8 md:pt-36 md:pb-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="font-pixel mb-5 text-[11px] tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
            ARCHIVE // SELECTED WORKS
          </p>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1
                style={{
                  letterSpacing: "var(--tracking-display)",
                  lineHeight: "var(--leading-display)",
                }}
                className="pixel-text-shadow-sm max-w-5xl font-[family-name:var(--font-big-shoulders)] text-5xl font-bold text-white uppercase sm:text-7xl md:text-8xl"
              >
                Projects
                <span className="text-[var(--color-accent)]">.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-[1.65] text-white/65 sm:text-lg">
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
                className="pixel-btn-lime group gap-2 px-5 py-2.5 font-pixel text-[11px] font-bold tracking-wider uppercase"
              >
                <span>Behance Gallery</span>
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

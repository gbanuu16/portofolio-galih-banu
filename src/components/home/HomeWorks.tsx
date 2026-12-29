import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { ProjectVisual } from "@/components/ProjectVisual";
import {
  PixelDitherDivider,
  PixelWindowBar,
} from "@/components/pixel/PixelSprites";

const FEATURED_SLUGS = [
  "sahabat-anak-indonesia",
  "ai-video-production-pipeline",
  "khannedy-capcut-editorial",
  "glamstitch-ai-catalog",
  "poster-thanker-boys",
  "smartbuyglasses-summer-campaign",
];

export function HomeWorks() {
  const selected = FEATURED_SLUGS.map((slug) =>
    projects.find((project) => project.slug === slug)
  ).filter((project): project is (typeof projects)[number] => Boolean(project));

  return (
    <section className="relative bg-[#07070b]/85 text-white">
      <PixelDitherDivider accent="#38ffd6" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:px-8 md:py-28 lg:px-12">
        {/* Header row */}
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end">
            <div>
              <p className="font-pixel mb-3 text-[11px] tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
                ARCHIVE // SELECTED BUILDS
              </p>
              <h2
                style={{ letterSpacing: "var(--tracking-heading)" }}
                className="pixel-text-shadow-sm font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-bold text-white uppercase sm:text-6xl md:text-7xl"
              >
                Selected Works
                <span className="text-[var(--color-accent)]">.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-[1.65] text-white/60 sm:text-base">
                Featured builds by {siteConfig.name} across software
                engineering, visual identity, motion graphics, and AI-native
                video.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.behance.net/gbanu16"
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn gap-2 px-4 py-2.5 font-pixel text-[11px] tracking-[0.14em] uppercase"
              >
                <span>Behance</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--color-accent-cyan)]" />
              </a>

              <Link
                href="/projects"
                className="pixel-btn-lime gap-2 px-5 py-2.5 font-pixel text-[11px] font-bold tracking-[0.14em] uppercase"
              >
                <span>All {projects.length} Works</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </MotionReveal>

        {/* 2x3 Dark Pixel Window Showcase Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {selected.map((project, idx) => (
            <MotionReveal key={project.id} delay={idx * 0.06} className="h-full">
              <article className="pixel-panel pixel-panel-hover group flex h-full flex-col overflow-hidden">
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="VIEW"
                  className="flex h-full flex-col"
                >
                  <PixelWindowBar
                    title={`PRJ_0${idx + 1} // ${project.category}`}
                    tag={project.year}
                    accent={
                      idx % 3 === 0
                        ? "lime"
                        : idx % 3 === 1
                          ? "cyan"
                          : "crimson"
                    }
                  />

                  {/* Visual frame */}
                  <div
                    style={
                      project.imageBg
                        ? { backgroundColor: project.imageBg }
                        : undefined
                    }
                    className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-white/12 bg-[#07070b]"
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`transition-transform duration-500 group-hover:scale-105 ${
                          project.imageFit === "contain"
                            ? "object-contain p-2 sm:p-3"
                            : "object-cover object-top"
                        }`}
                      />
                    ) : (
                      <ProjectVisual project={project} />
                    )}

                    {/* Hover View Project pixel badge */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#07070b]/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="pixel-btn-lime gap-2 px-4 py-2 font-pixel text-[11px] font-bold uppercase">
                        <span>Open File</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Metadata & tags */}
                  <div className="space-y-3 p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-[family-name:var(--font-big-shoulders)] text-2xl font-bold tracking-tight text-white uppercase transition-colors group-hover:text-[var(--color-accent-lime)] sm:text-3xl">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent-lime)]" />
                    </div>
                    <p className="line-clamp-2 text-sm leading-relaxed text-white/65">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/15 bg-[#07070b] px-2.5 py-0.5 font-mono text-[10px] text-[var(--color-accent-cyan)]/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

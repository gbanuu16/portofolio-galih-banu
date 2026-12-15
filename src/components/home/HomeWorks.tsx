import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { ProjectVisual } from "@/components/ProjectVisual";

const FEATURED_SLUGS = [
  "sahabat-anak-indonesia",
  "ai-video-production-pipeline",
  "glamstitch-ai-catalog",
  "web-portal-admin-cms-uiux",
  "poster-thanker-boys",
  "smartbuyglasses-summer-campaign",
];

export function HomeWorks() {
  const selected = FEATURED_SLUGS.map((slug) =>
    projects.find((project) => project.slug === slug)
  ).filter((project): project is (typeof projects)[number] => Boolean(project));

  return (
    <section className="relative bg-black/45 px-4 py-16 text-white sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header row */}
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end">
            <div>
              <h2
                style={{ letterSpacing: "var(--tracking-heading)" }}
                className="font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-extrabold text-white uppercase sm:text-7xl md:text-8xl"
              >
                Selected Works
                <span className="text-[var(--color-accent)]">.</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-[1.618] font-light text-white/55 sm:text-lg">
                Featured builds by {siteConfig.name} across software
                engineering, visual identity, motion graphics, and AI-native
                video.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="https://www.behance.net/gbanu16"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-white/85 uppercase transition-all duration-300 hover:border-white/40 hover:bg-white/10 hover:text-white sm:gap-2.5 sm:px-5 sm:py-3 sm:text-xs sm:tracking-[0.18em]"
              >
                <span>Behance</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <Link
                href="/projects"
                className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono text-[11px] tracking-[0.16em] text-white uppercase transition-all duration-300 hover:border-[var(--color-accent-lime)] hover:bg-[var(--color-accent-lime)] hover:text-black sm:gap-3 sm:px-6 sm:py-3 sm:text-xs sm:tracking-[0.2em]"
              >
                <span>View All {projects.length} Works</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </MotionReveal>

        {/* 2x3 Curated Featured Showcase Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {selected.map((project, idx) => (
            <MotionReveal key={project.id} delay={idx * 0.08}>
              <article className="group">
                <Link
                  href={`/projects/${project.slug}`}
                  data-cursor="VIEW"
                  className="block"
                >
                  {/* Visual frame */}
                  <div
                    style={
                      project.imageBg
                        ? { backgroundColor: project.imageBg }
                        : undefined
                    }
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#070707] shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-colors duration-500 group-hover:border-[var(--color-accent-lime)]/45"
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className={`transition-transform duration-700 group-hover:scale-105 ${
                          project.imageFit === "contain"
                            ? "object-contain p-2 sm:p-3"
                            : "object-cover object-top"
                        }`}
                      />
                    ) : (
                      <ProjectVisual project={project} />
                    )}

                    {/* Hover View Project badge */}
                    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 opacity-0 backdrop-blur-[2px] transition-opacity duration-400 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-lime)] px-5 py-2.5 text-xs font-semibold tracking-wide text-black shadow-xl">
                        <span>View Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Clean metadata + caption below image (zero overlap on thumbnail) */}
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wider uppercase">
                      <span className="text-[var(--color-accent-lime)]">
                        {project.category}
                      </span>
                      <span className="text-white/45 tabular-nums">
                        {project.year}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[var(--color-accent-lime)] sm:text-2xl">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/35 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent-lime)]" />
                    </div>
                    <p className="line-clamp-2 text-sm leading-relaxed font-light text-white/60">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-white/55"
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

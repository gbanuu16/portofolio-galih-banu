import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";

export function HomeWorks() {
  const selected = projects.slice(0, 4);

  return (
    <section className="relative bg-black px-4 py-24 text-white sm:px-6 md:px-8 md:py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Header row */}
        <MotionReveal>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2
                style={{ letterSpacing: "var(--tracking-heading)" }}
                className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.88] font-extrabold text-white uppercase sm:text-7xl md:text-8xl"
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

            <Link
              href="/projects"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 font-mono text-xs tracking-[0.2em] text-white uppercase transition-all duration-300 hover:border-[var(--color-accent-lime)] hover:bg-[var(--color-accent-lime)] hover:text-black"
            >
              <span>View All My Works</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </MotionReveal>

        {/* 2x2 Featured Showcase Grid */}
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
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="relative flex h-full w-full items-center justify-center transition-transform duration-700 group-hover:scale-105"
                        style={{
                          backgroundImage: `radial-gradient(circle at 75% 22%, ${project.visual.from}, ${project.visual.via} 50%, ${project.visual.to} 100%)`,
                        }}
                      >
                        <div
                          className="absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                            backgroundSize: "40px 40px",
                          }}
                        />
                        <span className="select-none font-[family-name:var(--font-big-shoulders)] text-6xl font-extrabold tracking-tight text-white/15 uppercase sm:text-7xl">
                          {project.title}
                        </span>
                      </div>
                    )}

                    {/* Hover View Project badge */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-400 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-black shadow-xl">
                        <span>View Project</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] tracking-wider text-white/75 uppercase backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  {/* Caption below image */}
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-medium tracking-tight text-white transition-colors group-hover:text-[var(--color-accent-lime)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-sm font-light text-white/55">
                        {project.description}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-white/35 tabular-nums">
                      {project.year}
                    </span>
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

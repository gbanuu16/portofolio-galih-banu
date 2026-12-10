import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { MotionReveal } from "@/components/MotionReveal";
import { ProjectCard } from "@/components/ProjectCard";
import { DisciplineMarquee } from "@/components/DisciplineMarquee";

const disciplineDetails = [
  {
    index: "01",
    title: "Software Engineering",
    summary:
      "Full-stack web apps, interactive frontends, creative tooling, and production TypeScript systems.",
  },
  {
    index: "02",
    title: "Graphic Design",
    summary:
      "Brand identity, editorial layouts, typography systems, and high-contrast digital art direction.",
  },
  {
    index: "03",
    title: "Motion Graphics",
    summary:
      "Kinetic typography, UI motion systems, visual rhythm, and dynamic broadcast/social packages.",
  },
  {
    index: "04",
    title: "AI-Native Video Editing",
    summary:
      "Generative video workflows, automated edit pipelines, and hybrid human + AI storytelling.",
  },
];

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* Subtle ambient background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 md:px-8 md:pt-36 lg:px-12">
        {/* Hero section */}
        <MotionReveal>
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-light text-white/70">
              {siteConfig.availability}
            </span>
          </div>

          <section className="pb-16 md:pb-24">
            <p className="mb-5 font-mono text-xs tracking-[0.38em] text-white/45 uppercase">
              {siteConfig.role}
            </p>

            <h1 className="font-[family-name:var(--font-big-shoulders)] text-7xl leading-[0.84] font-extrabold tracking-tight text-white uppercase sm:text-8xl md:text-9xl lg:text-[10.5rem]">
              {siteConfig.name}
              <span className="text-[var(--color-accent)]">.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed font-light text-white/65 sm:text-xl">
              {siteConfig.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-300 hover:scale-[1.02]"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-light text-white/80 transition-colors hover:border-white/35 hover:text-white"
              >
                <span>About Me</span>
              </Link>
              <span className="hidden font-mono text-xs text-white/35 sm:inline">
                Press ⌘K to navigate
              </span>
            </div>
          </section>
        </MotionReveal>

        {/* Four core pillars */}
        <div className="-mx-4 mb-12 sm:-mx-6 md:-mx-8 lg:-mx-12">
          <DisciplineMarquee />
        </div>

        <section className="py-10">
          <div className="mb-8 flex items-end justify-between">
            <p className="font-mono text-xs tracking-[0.32em] text-white/40 uppercase">
              Core Disciplines
            </p>
            <span className="font-mono text-xs text-white/35">
              04 CAPABILITIES
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {disciplineDetails.map((item, idx) => (
              <MotionReveal key={item.index} delay={idx * 0.06}>
                <article className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/[0.16] hover:bg-white/[0.04]">
                  <span className="font-mono text-xs text-white/35">
                    {item.index}
                  </span>
                  <h2 className="mt-4 text-lg font-medium tracking-tight text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed font-light text-white/55">
                    {item.summary}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* Selected works preview */}
        <section className="border-t border-white/[0.08] pt-16">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 font-mono text-xs tracking-[0.35em] text-white/40 uppercase">
                Selected Works
              </p>
              <h2 className="font-[family-name:var(--font-big-shoulders)] text-5xl font-extrabold tracking-tight text-white uppercase sm:text-6xl">
                Featured Projects
                <span className="text-[var(--color-accent)]">.</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-white/65 uppercase transition-colors hover:text-white"
            >
              <span>View all ({projects.length})</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-6 md:space-y-8">
            <ProjectCard project={featured[0]} layout="featured" index={0} priority />
            <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
              <ProjectCard project={featured[1]} layout="medium" index={1} />
              <ProjectCard project={featured[2]} layout="medium" index={2} />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

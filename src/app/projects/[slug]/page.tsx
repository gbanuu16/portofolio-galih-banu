import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-background px-4 pt-28 pb-24 sm:px-6 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Back link */}
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-white/50 uppercase transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* Hero header */}
        <MotionReveal>
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider text-white/45 uppercase">
              <span>{project.category}</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>{project.year}</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>{project.duration}</span>
            </div>

            <h1 className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.86] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl lg:text-9xl">
              {project.title}
              <span className="text-[var(--color-accent)]">.</span>
            </h1>

            <p className="max-w-3xl text-lg leading-relaxed font-light text-white/65 sm:text-xl">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform duration-300 hover:scale-[1.02]"
              >
                <span>Open Repository / Link</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/links"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-light text-white/80 transition-colors hover:border-white/35 hover:text-white"
              >
                <span>Discuss Similar Work</span>
              </Link>
            </div>
          </div>
        </MotionReveal>

        {/* Visual Showcase Banner */}
        <MotionReveal delay={0.08}>
          <div className="relative h-[340px] overflow-hidden rounded-3xl border border-white/10 sm:h-[460px] md:h-[540px]">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                className="object-cover"
              />
            ) : (
              <div
                className="relative flex h-full w-full items-center justify-center"
                style={{
                  backgroundImage: `radial-gradient(circle at 75% 25%, ${project.visual.from}, ${project.visual.via} 48%, ${project.visual.to} 100%)`,
                }}
              >
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                    backgroundSize: "52px 52px",
                  }}
                />
                <div className="relative text-center">
                  <p className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                    {project.visual.label}
                  </p>
                  <p className="mt-3 font-[family-name:var(--font-big-shoulders)] text-7xl font-extrabold tracking-tight text-white/15 uppercase sm:text-8xl md:text-9xl">
                    {project.title}
                  </p>
                  <p className="mt-4 font-mono text-[11px] text-white/35">
                    Drop a screenshot in public/images/ to replace this art-directed board
                  </p>
                </div>
              </div>
            )}
          </div>
        </MotionReveal>

        {/* Meta strip: Role, Metrics, Stack */}
        <MotionReveal delay={0.1}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
              <p className="font-mono text-[11px] tracking-[0.25em] text-white/40 uppercase">
                Role
              </p>
              <p className="mt-2 text-sm font-medium text-white">
                {project.role}
              </p>
            </div>
            {project.caseStudy.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
              >
                <p className="font-mono text-[11px] tracking-[0.25em] text-white/40 uppercase">
                  {metric.label}
                </p>
                <p className="mt-2 font-[family-name:var(--font-big-shoulders)] text-4xl font-extrabold tracking-tight text-white">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>

        {/* Overview, Challenge & Solution */}
        <MotionReveal delay={0.12}>
          <div className="grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h2 className="mb-3 font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                  Overview
                </h2>
                <p className="text-base leading-relaxed font-light text-white/75">
                  {project.caseStudy.overview}
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                  The Challenge
                </h2>
                <p className="text-base leading-relaxed font-light text-white/70">
                  {project.caseStudy.challenge}
                </p>
              </div>

              <div>
                <h2 className="mb-3 font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                  The Approach
                </h2>
                <p className="text-base leading-relaxed font-light text-white/70">
                  {project.caseStudy.solution}
                </p>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <h2 className="mb-4 font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                  Key Deliverables
                </h2>
                <ul className="space-y-3">
                  {project.caseStudy.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-light text-white/75"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-lime)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <h2 className="mb-4 font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
                  Tools &amp; Technologies
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-xs text-white/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </MotionReveal>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Project pagination"
          className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-12 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-white/25 hover:bg-white/[0.04]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-white/40 uppercase">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Project
            </span>
            <p className="mt-2 font-[family-name:var(--font-big-shoulders)] text-3xl font-bold text-white uppercase group-hover:text-[var(--color-accent-lime)]">
              {prevProject.title}
            </p>
            <p className="mt-1 font-mono text-xs text-white/45">
              {prevProject.category} · {prevProject.year}
            </p>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 text-left transition-colors hover:border-white/25 hover:bg-white/[0.04] sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-white/40 uppercase">
              Next Project
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 font-[family-name:var(--font-big-shoulders)] text-3xl font-bold text-white uppercase group-hover:text-[var(--color-accent-lime)]">
              {nextProject.title}
            </p>
            <p className="mt-1 font-mono text-xs text-white/45">
              {nextProject.category} · {nextProject.year}
            </p>
          </Link>
        </nav>

        <p className="sr-only">Case study authored by {siteConfig.name}.</p>
      </div>
    </main>
  );
}

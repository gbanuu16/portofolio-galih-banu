import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ProjectVideoGallery } from "@/components/ProjectVideoGallery";
import { ProjectImageGallery } from "@/components/ProjectImageGallery";
import { ProjectEmbedShowcase } from "@/components/ProjectEmbedShowcase";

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
    openGraph: {
      title: `${project.title} — ${siteConfig.name}`,
      description: project.description,
      ...(project.image
        ? { images: [{ url: project.image, alt: project.title }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${siteConfig.name}`,
      description: project.description,
      ...(project.image ? { images: [project.image] } : {}),
    },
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
    <main className="min-h-screen bg-transparent px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-10 sm:space-y-14">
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

            <h1 className="break-words font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl lg:text-9xl">
              {project.title}
              <span className="text-[var(--color-accent)]">.</span>
            </h1>

            <p className="max-w-3xl text-base leading-relaxed font-light text-white/65 sm:text-xl">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2 sm:gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-lime)] px-5 py-2.5 text-xs font-semibold text-black transition-transform duration-300 hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-sm"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {!project.link.includes("youtube.com") && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-black transition-transform duration-300 hover:scale-[1.02] sm:px-6 sm:py-3 sm:text-sm"
                >
                  <span>{project.linkLabel ?? "Open Repository / Link"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <Link
                href="/links"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-light text-white/80 transition-colors hover:border-white/35 hover:text-white sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>Discuss Similar Work</span>
              </Link>
            </div>
          </div>
        </MotionReveal>

        {/* Visual Showcase Banner (Interactive Video Gallery / Studio Image Gallery / Figma Embed / Studio Board) */}
        <MotionReveal delay={0.08}>
          {project.videos && project.videos.length > 0 ? (
            <ProjectVideoGallery
              videos={project.videos}
              channelLabel={
                project.link.includes("@gbanu16")
                  ? "@gbanu16"
                  : "@ai-zaman-now"
              }
            />
          ) : project.gallery && project.gallery.length > 0 ? (
            <ProjectImageGallery
              items={project.gallery}
              summary={project.gallerySummary}
            />
          ) : project.embedUrl && project.image ? (
            <ProjectEmbedShowcase
              title={project.title}
              image={project.image}
              embedUrl={project.embedUrl}
              prototypeEmbedUrl={project.prototypeEmbedUrl}
              liveUrl={project.liveUrl}
              figmaUrl={project.link}
            />
          ) : (
            <div className="relative h-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b] sm:h-[440px] sm:rounded-3xl md:h-[560px]">
              {project.embedUrl ? (
                <iframe
                  src={project.embedUrl}
                  title={`${project.title} — Interactive Figma Preview`}
                  className="h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              ) : project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 1152px"
                  priority
                  className="object-cover object-top"
                />
              ) : (
                <ProjectVisual project={project} variant="banner" />
              )}
            </div>
          )}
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
                <p className="mt-2 font-[family-name:var(--font-big-shoulders)] text-3xl leading-none font-extrabold tracking-tight text-white sm:text-4xl">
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

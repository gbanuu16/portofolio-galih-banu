"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { PixelWindowBar } from "@/components/pixel/PixelSprites";
import { ProjectVisual } from "./ProjectVisual";

const MotionLink = motion.create(Link);

interface ProjectCardProps {
  project: ProjectItem;
  layout: "featured" | "medium";
  index?: number;
  priority?: boolean;
}

export function ProjectCard({
  project,
  layout,
  index = 0,
  priority = false,
}: ProjectCardProps) {
  const isFeatured = layout === "featured";

  return (
    <MotionLink
      href={`/projects/${project.slug}`}
      data-cursor="VIEW"
      aria-label={`View ${project.title} case study`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.05, 0.22),
        ease: [0.23, 1, 0.32, 1],
      }}
      className="pixel-panel pixel-panel-hover group flex flex-col overflow-hidden"
    >
      <PixelWindowBar
        title={`${String(index + 1).padStart(2, "0")} // ${project.category}`}
        tag={project.year}
        accent={isFeatured ? "lime" : index % 2 === 0 ? "cyan" : "crimson"}
      />

      {/* Clean visual preview zone */}
      <div
        style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
        className={`relative w-full overflow-hidden border-b-2 border-white/12 bg-[#07070b] ${
          isFeatured
            ? "aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/10]"
            : "aspect-[16/10]"
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes={
              isFeatured
                ? "(max-width: 768px) 100vw, 1200px"
                : "(max-width: 1024px) 100vw, 50vw"
            }
            priority={priority}
            className={`transition-transform duration-500 group-hover:scale-[1.03] ${
              project.imageFit === "contain"
                ? "object-contain p-2 sm:p-4"
                : "object-cover object-top"
            }`}
          />
        ) : (
          <ProjectVisual
            project={project}
            variant={isFeatured ? "banner" : "card"}
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-[#07070b]/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Editorial details zone */}
      <div
        className={`flex flex-1 flex-col justify-between gap-4 ${
          isFeatured ? "p-6 sm:p-8" : "p-5 sm:p-6"
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`font-[family-name:var(--font-big-shoulders)] font-bold tracking-tight text-white uppercase transition-colors duration-200 group-hover:text-[var(--color-accent-lime)] ${
                isFeatured
                  ? "text-2xl sm:text-3xl md:text-4xl"
                  : "text-xl sm:text-2xl"
              }`}
            >
              {project.title}
            </h3>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-white/20 bg-[#07070b] text-white/80 transition-all duration-150 group-hover:border-[var(--color-accent-lime)] group-hover:bg-[var(--color-accent-lime)] group-hover:text-black">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="line-clamp-2 max-w-3xl text-sm leading-relaxed text-white/65 sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {project.technologies.slice(0, isFeatured ? 6 : 4).map((tech) => (
            <span
              key={tech}
              className="border border-white/15 bg-[#07070b] px-2.5 py-0.5 font-mono text-[10px] text-[var(--color-accent-cyan)]/90"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </MotionLink>
  );
}

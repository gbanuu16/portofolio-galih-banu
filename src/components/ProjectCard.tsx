"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.06, 0.25),
        ease: [0.23, 1, 0.32, 1],
      }}
      whileTap={{ scale: 0.992 }}
      className={`group flex flex-col overflow-hidden border border-white/[0.1] bg-[#0a0a0a]/90 transition-colors duration-500 hover:border-[var(--color-accent-lime)]/45 ${
        isFeatured ? "rounded-3xl" : "rounded-2xl"
      }`}
    >
      {/* Clean, unobstructed visual preview zone */}
      <div
        style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
        className={`relative w-full overflow-hidden border-b border-white/[0.08] bg-[#060606] ${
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
            className={`transition-transform duration-700 group-hover:scale-[1.03] ${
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

        {/* Subtle hover overlay */}
        <div className="pointer-events-none absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      {/* Dedicated editorial details zone — zero overlap with thumbnail */}
      <div
        className={`flex flex-1 flex-col justify-between gap-4 ${
          isFeatured ? "p-6 sm:p-8 md:p-9" : "p-5 sm:p-6"
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wider text-white/50 uppercase">
              <span className="text-[var(--color-accent-lime)]">
                {project.category}
              </span>
              <span className="h-1 w-1 rounded-full bg-white/25" />
              <span className="tabular-nums">{project.year}</span>
            </div>

            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-all duration-300 group-hover:border-[var(--color-accent-lime)] group-hover:bg-[var(--color-accent-lime)] group-hover:text-black">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <h3
            className={`font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[var(--color-accent-lime)] ${
              isFeatured
                ? "text-2xl sm:text-3xl md:text-4xl"
                : "text-xl sm:text-2xl"
            }`}
          >
            {project.title}
          </h3>

          <p className="line-clamp-2 max-w-3xl text-sm leading-relaxed font-light text-white/60 sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {project.technologies.slice(0, isFeatured ? 6 : 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-white/55"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </MotionLink>
  );
}

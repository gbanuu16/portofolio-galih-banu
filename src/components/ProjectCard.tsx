"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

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
  const isExternal = project.link.startsWith("http");

  return (
    <motion.a
      href={project.link}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={`Open ${project.title}`}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.75,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.23, 1, 0.32, 1],
      }}
      whileTap={{ scale: 0.992 }}
      className={`group relative block overflow-hidden border border-white/[0.08] bg-white/[0.02] transition-colors duration-700 hover:border-white/[0.18] ${
        isFeatured
          ? "h-[460px] rounded-3xl md:h-[580px] lg:h-[660px]"
          : "h-[380px] rounded-2xl md:h-[480px]"
      }`}
    >
      {/* Background image or art-directed gradient backdrop */}
      <div className="absolute inset-0 overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority={priority}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="relative h-full w-full transition-transform duration-700 group-hover:scale-105"
            style={{
              backgroundImage: `radial-gradient(circle at 75% 22%, ${project.visual.from}, ${project.visual.via} 48%, ${project.visual.to} 100%)`,
            }}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <span className="select-none font-[family-name:var(--font-big-shoulders)] text-6xl font-extrabold tracking-tight text-white/[0.06] uppercase sm:text-7xl md:text-8xl">
                {project.title}
              </span>
            </div>
            <div className="absolute right-6 bottom-6 hidden font-mono text-[10px] tracking-[0.25em] text-white/25 uppercase md:block">
              {project.visual.label}
            </div>
          </div>
        )}

        {/* Readability vignette overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-85" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      </div>

      {/* Card foreground content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 md:p-10">
        {/* Top meta row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-wider text-white/50 uppercase">
              {project.category}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span className="font-mono text-xs text-white/45 tabular-nums">
              {project.year}
            </span>
          </div>

          <motion.span
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.94 }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 hover:border-white/40 hover:bg-white/20"
          >
            <ArrowUpRight className="h-4 w-4" />
          </motion.span>
        </div>

        {/* Bottom title, description, and tech stack pills */}
        <div className="space-y-4">
          <div className="space-y-3">
            <h3
              className={`leading-none font-light tracking-tight text-white ${
                isFeatured
                  ? "text-4xl sm:text-5xl md:text-6xl"
                  : "text-3xl sm:text-4xl md:text-5xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed font-light text-white/70 sm:text-base md:text-lg">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 opacity-80 transition-all duration-500 sm:opacity-0 sm:group-hover:opacity-100">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] text-white/80 backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  );
}

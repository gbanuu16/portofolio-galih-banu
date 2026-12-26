"use client";

import { useState } from "react";
import {
  PROJECT_CATEGORIES,
  projects,
  type ProjectCategory,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const isEditorialLayout = activeCategory === "All" && filtered.length >= 6;
  const hasOddFilteredCount = filtered.length % 2 === 1;

  return (
    <div>
      {/* Dark Pixel category filter tabs */}
      <div className="mb-10 flex flex-wrap items-center gap-2.5">
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer border-2 px-4 py-2 font-pixel text-[11px] tracking-wider uppercase transition-all duration-100 ${
                isActive
                  ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-bold text-black shadow-[4px_4px_0_#ff2e4c]"
                  : "border-white/15 bg-[#0d0f18] text-white/70 shadow-[3px_3px_0_#000] hover:border-[var(--color-accent-lime)] hover:text-white"
              }`}
            >
              {category}{" "}
              <span className={isActive ? "opacity-75" : "opacity-50"}>
                [{count}]
              </span>
            </button>
          );
        })}
      </div>

      {/* Alternating 1-2-1-2 editorial rhythm for 'All', balanced grid for filtered */}
      {isEditorialLayout ? (
        <div className="space-y-6 md:space-y-8">
          <ProjectCard project={filtered[0]} layout="featured" index={0} priority />

          <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
            <ProjectCard project={filtered[1]} layout="medium" index={1} priority />
            <ProjectCard project={filtered[2]} layout="medium" index={2} />
          </div>

          <ProjectCard project={filtered[3]} layout="featured" index={3} />

          <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
            <ProjectCard project={filtered[4]} layout="medium" index={4} />
            <ProjectCard project={filtered[5]} layout="medium" index={5} />
          </div>

          {filtered.length > 6 && filtered.slice(6).length % 2 === 1 ? (
            <>
              <ProjectCard project={filtered[6]} layout="featured" index={6} />
              {filtered.length > 7 && (
                <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
                  {filtered.slice(7).map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      layout="medium"
                      index={idx + 7}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
              {filtered.slice(6).map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  layout="medium"
                  index={idx + 6}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6 md:space-y-8">
          {hasOddFilteredCount && filtered[0] && (
            <ProjectCard project={filtered[0]} layout="featured" index={0} priority />
          )}
          {(hasOddFilteredCount ? filtered.slice(1) : filtered).length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
              {(hasOddFilteredCount ? filtered.slice(1) : filtered).map(
                (project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    layout="medium"
                    index={hasOddFilteredCount ? idx + 1 : idx}
                    priority={!hasOddFilteredCount && idx < 2}
                  />
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

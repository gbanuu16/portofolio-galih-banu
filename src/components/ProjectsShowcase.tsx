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

  return (
    <div>
      {/* Category filter pills */}
      <div className="mb-10 flex flex-wrap items-center gap-2.5">
        {PROJECT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-300 ${
                isActive
                  ? "border-white bg-white text-black"
                  : "border-white/12 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Alternating editorial layout for 'All', clean 2-col grid for filtered */}
      {isEditorialLayout ? (
        <div className="space-y-6 md:space-y-8">
          <ProjectCard project={filtered[0]} layout="featured" index={0} priority />

          <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
            <ProjectCard project={filtered[1]} layout="medium" index={1} priority />
            <ProjectCard project={filtered[2]} layout="medium" index={2} />
          </div>

          <ProjectCard project={filtered[3]} layout="featured" index={3} />

          <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
            {filtered.slice(4).map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                layout="medium"
                index={idx + 4}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              layout={filtered.length === 1 ? "featured" : "medium"}
              index={idx}
              priority={idx < 2}
            />
          ))}
        </div>
      )}
    </div>
  );
}

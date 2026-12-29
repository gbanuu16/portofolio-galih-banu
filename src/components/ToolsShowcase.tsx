"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PixelWindowBar } from "@/components/pixel/PixelSprites";
import { SpotlightCard } from "./SpotlightCard";

interface ToolItem {
  name: string;
  note: string;
  tag: string;
}

interface ToolGroup {
  category:
    | "Software Engineering"
    | "Graphic Design"
    | "Motion Graphics"
    | "AI-Native Video";
  items: ToolItem[];
}

const TOOL_GROUPS: ToolGroup[] = [
  {
    category: "Software Engineering",
    items: [
      {
        name: "SvelteKit (Svelte 5) & TypeScript",
        note: "Full-stack reactive web apps, type-safe UI & Tailwind CSS",
        tag: "Frontend",
      },
      {
        name: "Bun, Elysia & REST API",
        note: "High-speed backend APIs with Zod validation, JWT Auth & Swagger",
        tag: "Backend",
      },
      {
        name: "MySQL & Drizzle ORM",
        note: "Relational schema design, migrations & typed SQL queries",
        tag: "Database",
      },
      {
        name: "PHP & CodeIgniter 4 (MVC)",
        note: "Structured MVC web applications & server-rendered platforms",
        tag: "Backend",
      },
      {
        name: "GitHub Actions, Railway & GitHub Pages",
        note: "Automated CI/CD pipelines, Git workflows & production deploys",
        tag: "DevOps",
      },
    ],
  },
  {
    category: "Graphic Design",
    items: [
      {
        name: "Figma",
        note: "Wireframing, UI/UX design systems & interactive prototyping",
        tag: "Primary",
      },
      {
        name: "Adobe Illustrator",
        note: "Brand identity, custom apparel vectors & graphic layouts",
        tag: "Identity",
      },
      {
        name: "Adobe Photoshop",
        note: "Campaign posters, thumbnails, key visuals & retouching",
        tag: "Imaging",
      },
      {
        name: "AI Flow (Google Flow)",
        note: "Apparel catalog visual production (models, fabrics & colorways) for Glamstitch",
        tag: "AI Catalog",
      },
      {
        name: "Canva",
        note: "Rapid social media visuals & digital marketing deliverables",
        tag: "Social",
      },
    ],
  },
  {
    category: "Motion Graphics",
    items: [
      {
        name: "React (Remotion) & HyperFrames",
        note: "Programmatic HTML/CSS & React-to-video motion graphics",
        tag: "Creative Code",
      },
      {
        name: "three.js (WebGL)",
        note: "3D cartoon worlds & lip-synced 3D voxel character animations",
        tag: "3D Motion",
      },
      {
        name: "CapCut (100% Manual · No AI)",
        note: "Full manual long-form YouTube editing on @khannedy — narrative cuts, keyframes, B-roll, typography & color grading",
        tag: "Manual Craft",
      },
      {
        name: "OBS Studio & Camera Operation",
        note: "Live streaming production, studio camera capture & overlays",
        tag: "Broadcast",
      },
    ],
  },
  {
    category: "AI-Native Video",
    items: [
      {
        name: "FFrames (Rust)",
        note: "Programmatic SVG/Skia video rendering in Rust powering 100% Full-AI episodes on @ai-zaman-now",
        tag: "Rust Engine",
      },
      {
        name: "Custom Claude Code Skills (Vox Pipeline)",
        note: "Self-authored Claude Code skills automating script-to-1080p60 Vox-style collage explainers, cuts & layout QA",
        tag: "Custom AI Skill",
      },
      {
        name: "Python, FFmpeg & mlx-whisper",
        note: "Local transcription, retake/silence trimming, LUT color grading & automated 1080p60 render CLI",
        tag: "Automation",
      },
      {
        name: "Remotion, HyperFrames & ElevenLabs API",
        note: "Optional 3D scenes, HTML/React motion blocks & studio-grade AI voiceovers",
        tag: "AI Motion",
      },
    ],
  },
];

const CATEGORIES: Array<"All" | ToolGroup["category"]> = [
  "All",
  "Software Engineering",
  "Graphic Design",
  "Motion Graphics",
  "AI-Native Video",
];

export function ToolsShowcase() {
  const [active, setActive] = useState<"All" | ToolGroup["category"]>("All");

  const visibleGroups =
    active === "All"
      ? TOOL_GROUPS
      : TOOL_GROUPS.filter((g) => g.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2.5">
        {CATEGORIES.map((category) => {
          const isSelected = active === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={`cursor-pointer border-2 px-4 py-2 font-pixel text-[11px] tracking-wider uppercase transition-all duration-100 ${
                isSelected
                  ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-bold text-black shadow-[4px_4px_0_#ff2e4c]"
                  : "border-white/15 bg-[#0d0f18] text-white/70 shadow-[3px_3px_0_#000] hover:border-[var(--color-accent-lime)] hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div
        className={`grid grid-cols-1 gap-6 ${
          visibleGroups.length === 1 ? "md:grid-cols-1" : "md:grid-cols-2"
        }`}
      >
        {visibleGroups.map((group, idx) => (
          <motion.section
            key={group.category}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <SpotlightCard className="pixel-panel h-full overflow-hidden">
              <PixelWindowBar
                title={`LOADOUT_0${idx + 1} // ${group.category}`}
                tag={`${group.items.length} TOOLS`}
                accent={idx % 2 === 0 ? "lime" : "cyan"}
              />
              <ul className="space-y-4 p-6 sm:p-7">
                {group.items.map((tool) => (
                  <li
                    key={tool.name}
                    className="flex flex-col items-start justify-between gap-2 border-b-2 border-white/[0.08] pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white sm:text-base">
                        {tool.name}
                      </p>
                      <p className="mt-0.5 text-xs text-white/60 sm:text-sm">
                        {tool.note}
                      </p>
                    </div>
                    <span className="font-pixel shrink-0 border border-white/20 bg-[#07070b] px-2.5 py-0.5 text-[9px] text-[var(--color-accent-cyan)] uppercase">
                      {tool.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </motion.section>
        ))}
      </div>
    </div>
  );
}

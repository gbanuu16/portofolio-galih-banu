"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
      { name: "Next.js & React 19", note: "App Router, RSC, TypeScript interfaces", tag: "Core" },
      { name: "Tailwind CSS v4", note: "Design tokens, cascade layers & rapid styling", tag: "Core" },
      { name: "Node.js & Python", note: "APIs, CLI automation, media scripts", tag: "Backend" },
      { name: "PostgreSQL & Redis", note: "Relational storage, queues & caching", tag: "Data" },
      { name: "Git, GitHub & Vercel", note: "Incremental shipping & edge deploys", tag: "DevOps" },
    ],
  },
  {
    category: "Graphic Design",
    items: [
      { name: "Figma", note: "UI systems, interactive prototypes, grids", tag: "Primary" },
      { name: "Adobe Illustrator", note: "Brand marks, vector icons & typography", tag: "Identity" },
      { name: "Adobe Photoshop", note: "Key visuals, art direction & compositing", tag: "Imaging" },
    ],
  },
  {
    category: "Motion Graphics",
    items: [
      { name: "After Effects", note: "Kinetic type, compositing & brand reels", tag: "Primary" },
      { name: "Framer Motion & GSAP", note: "Interactive web motion & transitions", tag: "Web Motion" },
      { name: "Remotion", note: "Code-driven React-to-60fps video pipelines", tag: "Programmatic" },
    ],
  },
  {
    category: "AI-Native Video",
    items: [
      { name: "Google Veo & Generative Models", note: "Art-directed AI b-roll & visual concepts", tag: "Generative" },
      { name: "DaVinci Resolve / CapCut", note: "Color grading, LUT matching & final pacing", tag: "Editorial" },
      { name: "FFmpeg & Whisper", note: "Automated silence trimming & word captions", tag: "Pipeline" },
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
              className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-xs tracking-wide transition-all duration-300 ${
                isSelected
                  ? "border-white bg-white text-black"
                  : "border-white/12 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white"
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
        {visibleGroups.map((group) => (
          <motion.section
            key={group.category}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <SpotlightCard className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
              <h2
                style={{ letterSpacing: "var(--tracking-eyebrow)" }}
                className="mb-6 font-mono text-xs text-[var(--color-accent-lime)] uppercase"
              >
                {group.category}
              </h2>
              <ul className="space-y-4">
                {group.items.map((tool) => (
                  <li
                    key={tool.name}
                    className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-4 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <p className="text-base font-medium text-white">
                        {tool.name}
                      </p>
                      <p className="mt-0.5 text-sm font-light text-white/55">
                        {tool.note}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-white/55 uppercase">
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

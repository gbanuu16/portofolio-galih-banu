"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers, Monitor, Play } from "lucide-react";

interface ProjectEmbedShowcaseProps {
  title: string;
  image: string;
  embedUrl: string;
  prototypeEmbedUrl?: string;
  liveUrl?: string;
  figmaUrl: string;
}

type PreviewTab = "landing" | "prototype" | "canvas";

export function ProjectEmbedShowcase({
  title,
  image,
  embedUrl,
  prototypeEmbedUrl,
  liveUrl,
  figmaUrl,
}: ProjectEmbedShowcaseProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>("landing");

  return (
    <div className="space-y-4">
      {/* Mode switcher bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("landing")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-all sm:gap-2 sm:px-4 sm:py-2 sm:text-[11px] ${
              activeTab === "landing"
                ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-semibold text-black"
                : "border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>Landing Page Preview</span>
          </button>

          {prototypeEmbedUrl && (
            <button
              type="button"
              onClick={() => setActiveTab("prototype")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-all sm:gap-2 sm:px-4 sm:py-2 sm:text-[11px] ${
                activeTab === "prototype"
                  ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-semibold text-black"
                  : "border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white"
              }`}
            >
              <Play className="h-3.5 w-3.5" />
              <span>Interactive Prototype</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setActiveTab("canvas")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-all sm:gap-2 sm:px-4 sm:py-2 sm:text-[11px] ${
              activeTab === "canvas"
                ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-semibold text-black"
                : "border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Figma Canvas (20+ Screens)</span>
          </button>
        </div>

        <a
          href={liveUrl ?? figmaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-white/60 uppercase transition-colors hover:text-[var(--color-accent-lime)]"
        >
          <span>Open Fullscreen</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Main viewport container */}
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0b0b0b] shadow-2xl sm:rounded-3xl">
        {/* Subtle browser chrome bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0d0d0d] px-3.5 py-2.5 sm:px-4">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
          </div>
          <span className="max-w-[75%] truncate rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9px] tracking-wider text-white/55 sm:px-3 sm:text-[10px]">
            {activeTab === "landing"
              ? "DPMD SUBANG · LANDING PAGE PREVIEW"
              : activeTab === "prototype"
                ? "FIGMA · INTERACTIVE WEBSITE PROTOTYPE"
                : "FIGMA · 20+ PORTAL & ADMIN CMS SCREENS"}
          </span>
          <span className="hidden w-10 sm:block" aria-hidden="true" />
        </div>

        {activeTab === "landing" ? (
          <div className="relative h-[260px] w-full bg-white sm:h-[480px] md:h-[620px]">
            <Image
              src={image}
              alt={`${title} — Landing Page Preview`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-contain object-top p-2 sm:p-4"
            />
          </div>
        ) : activeTab === "prototype" && prototypeEmbedUrl ? (
          <div className="relative h-[360px] w-full bg-[#111] sm:h-[520px] md:h-[600px]">
            <iframe
              key="prototype"
              src={prototypeEmbedUrl}
              title={`${title} — Interactive Website Prototype`}
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="relative h-[360px] w-full bg-[#111] sm:h-[520px] md:h-[600px]">
            <iframe
              key="canvas"
              src={embedUrl}
              title={`${title} — Interactive Figma Canvas`}
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        )}
      </div>
    </div>
  );
}

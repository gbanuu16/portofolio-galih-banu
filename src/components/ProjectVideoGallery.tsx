"use client";

import { useState } from "react";
import { ArrowUpRight, Film, Play } from "lucide-react";
import type { ProjectVideoItem } from "@/data/projects";

interface ProjectVideoGalleryProps {
  videos: ProjectVideoItem[];
  channelLabel?: string;
  workflowBadge?: string;
  channelUrl?: string;
}

export function ProjectVideoGallery({
  videos,
  channelLabel = "@gbanu16",
  workflowBadge,
  channelUrl,
}: ProjectVideoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = videos[activeIndex];

  if (!current) return null;

  return (
    <div className="space-y-4">
      {/* Main 16:9 embedded video showcase */}
      <div className="pixel-panel overflow-hidden shadow-2xl">
        {/* Top workflow bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-white/12 bg-[#141726] px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="animate-pixel-blink h-2 w-2 shrink-0 bg-[var(--color-accent-lime)]" />
            <span className="font-pixel truncate text-[10px] tracking-[0.16em] text-[var(--color-accent-lime)] uppercase">
              {workflowBadge ?? `YOUTUBE // ${channelLabel}`}
            </span>
          </div>
          <span className="font-mono text-[11px] text-white/60">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(videos.length).padStart(2, "0")} VIDEOS
          </span>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <iframe
            key={current.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?rel=0&modestbranding=1`}
            title={current.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-white/12 bg-[#0b0d15] p-4 sm:px-5 sm:py-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-accent-lime)] uppercase">
              Now Playing · {current.tag}
              {current.duration ? ` · ${current.duration}` : ""}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
              {current.title}
            </p>
          </div>
          {channelUrl ? (
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 border border-white/15 bg-[#07070b] px-3.5 py-1.5 font-mono text-[11px] text-white/80 transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)]"
            >
              <Film className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              <span>{channelLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-2 border border-white/15 bg-[#07070b] px-3.5 py-1.5 font-mono text-[11px] text-white/75">
              <Film className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              <span>{channelLabel}</span>
            </span>
          )}
        </div>
      </div>

      {/* Episode switcher cards */}
      <div
        className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${
          videos.length >= 5 ? "lg:grid-cols-3" : "lg:grid-cols-4"
        }`}
      >
        {videos.map((video, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={video.youtubeId}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`cursor-pointer border-2 p-4 text-left transition-all ${
                isActive
                  ? "border-[var(--color-accent-lime)] bg-[#14182a] text-white shadow-[3px_3px_0_#e8ff00]"
                  : "border-white/12 bg-[#0d0f18] text-white/65 shadow-[3px_3px_0_#000] hover:border-white/35 hover:text-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider uppercase opacity-80">
                <span className="truncate">
                  {String(idx + 1).padStart(2, "0")} · {video.tag}
                </span>
                <div className="flex shrink-0 items-center gap-1.5">
                  {video.duration && (
                    <span className="border border-white/15 bg-black/40 px-1.5 py-0.5 text-[9px] text-white/70">
                      {video.duration}
                    </span>
                  )}
                  {isActive && (
                    <Play className="h-3 w-3 shrink-0 fill-current text-[var(--color-accent-lime)]" />
                  )}
                </div>
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-snug font-medium">
                {video.title}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

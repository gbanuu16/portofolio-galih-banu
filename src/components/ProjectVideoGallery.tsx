"use client";

import { useState } from "react";
import { Film, Play } from "lucide-react";
import type { ProjectVideoItem } from "@/data/projects";

interface ProjectVideoGalleryProps {
  videos: ProjectVideoItem[];
  channelLabel?: string;
}

export function ProjectVideoGallery({
  videos,
  channelLabel = "@gbanu16",
}: ProjectVideoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = videos[activeIndex];

  if (!current) return null;

  return (
    <div className="space-y-4">
      {/* Main 16:9 embedded video showcase */}
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-black shadow-2xl sm:rounded-3xl">
        <div className="relative aspect-video w-full">
          <iframe
            key={current.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?rel=0&modestbranding=1`}
            title={current.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#090909] p-4 sm:px-5 sm:py-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-accent-lime)] uppercase">
              Now Playing · {current.tag}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
              {current.title}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] text-white/75">
            <Film className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            <span>{channelLabel}</span>
          </span>
        </div>
      </div>

      {/* Episode switcher cards */}
      <div
        className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${
          videos.length >= 6 ? "lg:grid-cols-3" : "lg:grid-cols-4"
        }`}
      >
        {videos.map((video, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={video.youtubeId}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                isActive
                  ? "border-[var(--color-accent-lime)]/65 bg-white/[0.07] text-white"
                  : "border-white/[0.08] bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider uppercase opacity-75">
                <span>
                  {String(idx + 1).padStart(2, "0")} · {video.tag}
                </span>
                {isActive && (
                  <Play className="h-3 w-3 shrink-0 fill-current text-[var(--color-accent-lime)]" />
                )}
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

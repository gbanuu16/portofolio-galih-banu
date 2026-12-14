"use client";

import { useState } from "react";
import { ArrowUpRight, Film, Play } from "lucide-react";
import type { ProjectVideoItem } from "@/data/projects";

interface ProjectVideoGalleryProps {
  videos: ProjectVideoItem[];
  channelUrl: string;
}

export function ProjectVideoGallery({
  videos,
  channelUrl,
}: ProjectVideoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = videos[activeIndex];

  return (
    <div className="space-y-4">
      {/* Main 16:9 embedded YouTube showcase */}
      <div className="overflow-hidden rounded-3xl border border-white/12 bg-black shadow-2xl">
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

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#090909] px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-accent-lime)] uppercase">
              Now Playing · {current.tag}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
              {current.title}
            </p>
          </div>
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] text-white/85 transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)]"
          >
            <Film className="h-4 w-4 text-[var(--color-accent)]" />
            <span>@ai-zaman-now</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Episode switcher cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                <span>0{idx + 1} · {video.tag}</span>
                {isActive && (
                  <Play className="h-3 w-3 fill-current text-[var(--color-accent-lime)]" />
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

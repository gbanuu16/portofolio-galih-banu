"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Film, Play, X } from "lucide-react";
import { useLenis } from "./SmoothScroll";

interface ShowreelVideo {
  id: string;
  youtubeId: string;
  code: string;
  title: string;
  tag: string;
  summary: string;
}

const CHANNEL_URL = "https://www.youtube.com/@ai-zaman-now/videos";

const SHOWREEL_VIDEOS: ShowreelVideo[] = [
  {
    id: "openclaw",
    youtubeId: "u2d7P0wLOyY",
    code: "EP 01",
    title: "Berkenalan dengan OpenClaw untuk Pemula",
    tag: "AI Editing · Motion",
    summary:
      "AI-assisted talking-head edit with automated pacing, kinetic visual callouts, and clean editorial motion graphics.",
  },
  {
    id: "claude-pemula",
    youtubeId: "L3e_wP_hAlE",
    code: "EP 02",
    title: "Belajar AI Claude untuk Pemula",
    tag: "AI Explainer · Pipeline",
    summary:
      "Script-to-render educational video produced with code-driven overlays, synchronized captions, and crisp chapter framing.",
  },
  {
    id: "chatgpt-gemini-claude",
    youtubeId: "eopuMbWn9mw",
    code: "EP 03",
    title: "ChatGPT vs Gemini vs Claude. Bagusan Mana?",
    tag: "Comparison · Motion",
    summary:
      "Side-by-side AI model breakdown edited with dynamic comparison graphics, tight retention pacing, and color grading.",
  },
  {
    id: "ai-chatbot-agentic",
    youtubeId: "099RY8yJkv8",
    code: "EP 04",
    title: "Perbedaan AI, Chatbot dan Agentic AI",
    tag: "Concept Visual · AI Video",
    summary:
      "Visual storytelling explaining AI vs Chatbot vs Agentic AI with modular motion diagrams built through the AI video pipeline.",
  },
];

export function ShowreelModal() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const lenisRef = useLenis();

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (!open) return;
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % SHOWREEL_VIDEOS.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + SHOWREEL_VIDEOS.length) % SHOWREEL_VIDEOS.length
        );
      }
    };
    document.addEventListener("open-showreel", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("open-showreel", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      return () => {
        lenis?.start();
        document.body.style.overflow = "";
      };
    }
    lenis?.start();
    document.body.style.overflow = "";
  }, [open, lenisRef]);

  const activeVideo = SHOWREEL_VIDEOS[activeIndex];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galih Banu AI Video Editing Showreel — AI Zaman Now"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 max-h-[92dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-white/15 bg-[#0a0a0a] shadow-2xl"
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[var(--color-accent)]" />
                <span className="truncate font-mono text-[11px] tracking-[0.18em] text-white/80 uppercase sm:text-xs sm:tracking-[0.22em]">
                  AI Editing Showreel — @ai-zaman-now
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] tracking-wider text-white/80 uppercase transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)] sm:inline-flex"
                >
                  <Film className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  <span>YouTube Channel</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close showreel"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition-colors hover:border-white/35 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Real 16:9 YouTube Player */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            {/* Active video info & quick actions */}
            <div className="flex flex-col justify-between gap-3 border-t border-white/10 bg-[#0b0b0b] px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white sm:text-base">
                  {activeVideo.title}
                </p>
                <p className="mt-0.5 text-xs font-light text-white/55">
                  {activeVideo.summary}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Link
                  href="/projects/ai-video-production-pipeline"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-lime)] px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-wider text-black uppercase transition-transform hover:scale-[1.02]"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] tracking-wider text-white/80 uppercase transition-colors hover:border-white/35 hover:text-white"
                >
                  <span>Watch on YT</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* 4-episode selector bar */}
            <div className="grid grid-cols-1 gap-2 border-t border-white/10 bg-[#070707] p-4 sm:grid-cols-2 lg:grid-cols-4">
              {SHOWREEL_VIDEOS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-xl border p-3 text-left transition-all ${
                      isActive
                        ? "border-[var(--color-accent-lime)]/70 bg-white/[0.08] text-white"
                        : "border-white/[0.06] bg-white/[0.02] text-white/55 hover:border-white/20 hover:text-white/85"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-wider uppercase opacity-75">
                      <span>{item.code}</span>
                      {isActive && (
                        <Play className="h-3 w-3 fill-current text-[var(--color-accent-lime)]" />
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug font-medium">
                      {item.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

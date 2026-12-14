"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Sparkles, X } from "lucide-react";
import { useLenis } from "./SmoothScroll";

interface ReelChapter {
  id: string;
  code: string;
  title: string;
  discipline: string;
  duration: string;
  summary: string;
  accent: string;
}

const REEL_CHAPTERS: ReelChapter[] = [
  {
    id: "ai-video",
    code: "00:00 — 00:18",
    title: "AI Video Production Pipeline",
    discipline: "AI-Native Video",
    duration: "18s",
    summary:
      "Claude Code skills, Whisper word-synced captions, ElevenLabs voiceovers, Veo 3 footage, and Python/FFmpeg automation from script to 1080p render.",
    accent: "#ff2e2e",
  },
  {
    id: "motion",
    code: "00:18 — 00:36",
    title: "Algorithm & 3D Voxel Motion",
    discipline: "Motion Graphics",
    duration: "18s",
    summary:
      "Binary Search, B+Tree, and Heap visualizers alongside lip-synced 3D cartoon & voxel shorts built with Remotion, HyperFrames, and three.js.",
    accent: "#e8ff00",
  },
  {
    id: "graphic",
    code: "00:36 — 00:50",
    title: "UI/UX & Brand Visual Systems",
    discipline: "Graphic Design",
    duration: "14s",
    summary:
      "Figma e-commerce & university redesigns (Sneakers Area, Web UNSUB) plus custom apparel graphics & campaign visuals for Glamstitch and Dighouse.",
    accent: "#38bdf8",
  },
  {
    id: "engineering",
    code: "00:50 — 01:05",
    title: "Full-Stack Web Platforms",
    discipline: "Software Engineering",
    duration: "15s",
    summary:
      "Sahabat Anak Indonesia (SvelteKit 5, TypeScript, Bun/Elysia, MySQL, Drizzle ORM, JWT, Swagger) and CodeIgniter 4 MVC web applications.",
    accent: "#34d399",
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
    };
    document.addEventListener("open-showreel", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("open-showreel", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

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

  const chapter = REEL_CHAPTERS[activeIndex];

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galih Banu 2026 Showreel"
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
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]" />
                <span className="truncate font-mono text-[11px] tracking-[0.2em] text-white/75 uppercase sm:text-xs sm:tracking-[0.25em]">
                  Showreel 2026 — Galih Banu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close showreel"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition-colors hover:border-white/35 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 16:9 interactive stage on desktop, flexible min-height on narrow mobile */}
            <div className="relative min-h-[300px] w-full overflow-hidden bg-black sm:min-h-0 sm:aspect-video">
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="relative flex h-full min-h-[300px] w-full flex-col justify-between gap-5 p-5 sm:min-h-0 sm:p-10"
                style={{
                  backgroundImage: `radial-gradient(circle at 75% 25%, ${chapter.accent}28, #0b0b0b 55%, #000000 100%)`,
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />

                <div className="relative flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[10px] tracking-wider text-white/80 uppercase backdrop-blur-sm sm:text-[11px]">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent-lime)]" />
                    {chapter.discipline}
                  </span>
                  <span className="font-mono text-[11px] text-white/45 tabular-nums sm:text-xs">
                    {chapter.code}
                  </span>
                </div>

                <div className="relative my-auto max-w-2xl space-y-2.5 sm:space-y-3">
                  <h3 className="font-[family-name:var(--font-big-shoulders)] text-4xl leading-[0.88] font-extrabold tracking-tight text-white uppercase sm:text-6xl md:text-7xl">
                    {chapter.title}
                  </h3>
                  <p className="text-xs leading-relaxed font-light text-white/70 sm:text-base">
                    {chapter.summary}
                  </p>
                </div>

                <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[11px] text-white/45">
                  <span className="inline-flex items-center gap-2">
                    <Play className="h-3.5 w-3.5 fill-current text-[var(--color-accent-lime)]" />
                    Preview Reel Board · Drop MP4 at public/videos/showreel.mp4
                  </span>
                  <span>60FPS · 16:9</span>
                </div>
              </motion.div>
            </div>

            {/* Chapter selector bar */}
            <div className="grid grid-cols-2 gap-2 border-t border-white/10 bg-[#070707] p-4 sm:grid-cols-4">
              {REEL_CHAPTERS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-xl border p-3 text-left transition-all ${
                      isActive
                        ? "border-white/30 bg-white/[0.08] text-white"
                        : "border-white/[0.06] bg-white/[0.02] text-white/50 hover:border-white/20 hover:text-white/80"
                    }`}
                  >
                    <p className="font-mono text-[10px] tracking-wider uppercase opacity-70">
                      0{idx + 1} · {item.duration}
                    </p>
                    <p className="mt-1 truncate text-xs font-medium">
                      {item.discipline}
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

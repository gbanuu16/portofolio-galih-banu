"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { useLenis } from "./SmoothScroll";

interface ReelChapter {
  id: string;
  slug: string;
  code: string;
  title: string;
  discipline: string;
  duration: string;
  summary: string;
  highlights: string[];
  accent: string;
}

const CHAPTER_DURATION_MS = 6000;

const REEL_CHAPTERS: ReelChapter[] = [
  {
    id: "ai-video",
    slug: "ai-video-production-pipeline",
    code: "00:00 — 00:18",
    title: "AI Video Production Pipeline",
    discipline: "AI-Native Video",
    duration: "18s",
    summary:
      "Claude Code skills, Whisper word-synced captions, ElevenLabs voiceovers, Veo 3 footage, and Python/FFmpeg automation from script to 1080p render.",
    highlights: ["Claude Code", "Whisper Sync", "ElevenLabs", "FFmpeg"],
    accent: "#ff2e2e",
  },
  {
    id: "motion",
    slug: "pzn-algorithm-motion-reels",
    code: "00:18 — 00:36",
    title: "Algorithm & 3D Voxel Motion",
    discipline: "Motion Graphics",
    duration: "18s",
    summary:
      "Binary Search, B+Tree, and Heap visualizers alongside lip-synced 3D cartoon & voxel shorts built with Remotion, HyperFrames, and three.js.",
    highlights: ["three.js 3D", "Remotion", "HyperFrames", "60FPS"],
    accent: "#e8ff00",
  },
  {
    id: "graphic",
    slug: "web-portal-admin-cms-uiux",
    code: "00:36 — 00:50",
    title: "UI/UX & Brand Visual Systems",
    discipline: "Graphic Design",
    duration: "14s",
    summary:
      "20+ screen Figma institutional portal & CMS, Sneakers Area e-commerce, Web UNSUB redesign, plus custom apparel & campaign graphics.",
    highlights: ["Figma 20+ Views", "Brand Identity", "Apparel", "Design Systems"],
    accent: "#38bdf8",
  },
  {
    id: "engineering",
    slug: "sahabat-anak-indonesia",
    code: "00:50 — 01:05",
    title: "Full-Stack Web Platforms",
    discipline: "Software Engineering",
    duration: "15s",
    summary:
      "Sahabat Anak Indonesia (SvelteKit 5, TypeScript, Bun/Elysia, MySQL, Drizzle ORM, JWT, Swagger) and CodeIgniter 4 MVC web applications.",
    highlights: ["SvelteKit 5", "Bun & Elysia", "MySQL", "GH Actions"],
    accent: "#34d399",
  },
];

export function ShowreelModal() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hasVideoFile, setHasVideoFile] = useState(false);
  const lenisRef = useLenis();

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setPlaying(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (!open) return;
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % REEL_CHAPTERS.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + REEL_CHAPTERS.length) % REEL_CHAPTERS.length
        );
      } else if (e.key === " ") {
        e.preventDefault();
        setPlaying((prev) => !prev);
      }
    };
    document.addEventListener("open-showreel", onOpen);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("open-showreel", onOpen);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Check once when opened whether a local MP4 showreel exists at /videos/showreel.mp4
  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch("/videos/showreel.mp4", { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) setHasVideoFile(true);
      })
      .catch(() => {
        // Fallback to interactive kinetic reel stage
      });
    return () => {
      active = false;
    };
  }, [open]);

  // Auto-advance chapters when interactive reel stage is playing
  useEffect(() => {
    if (!open || !playing || hasVideoFile) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REEL_CHAPTERS.length);
    }, CHAPTER_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [open, playing, hasVideoFile, activeIndex]);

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
  const prevChapter = () =>
    setActiveIndex(
      (prev) => (prev - 1 + REEL_CHAPTERS.length) % REEL_CHAPTERS.length
    );
  const nextChapter = () =>
    setActiveIndex((prev) => (prev + 1) % REEL_CHAPTERS.length);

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
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[var(--color-accent)]" />
                <span className="truncate font-mono text-[11px] tracking-[0.2em] text-white/75 uppercase sm:text-xs sm:tracking-[0.25em]">
                  Showreel 2026 — Galih Banu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close showreel"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition-colors hover:border-white/35 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Stage: native MP4 player if available, otherwise auto-playing interactive reel */}
            {hasVideoFile ? (
              <div className="relative aspect-video w-full bg-black">
                <video
                  src="/videos/showreel.mp4"
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="relative min-h-[320px] w-full overflow-hidden bg-black sm:min-h-0 sm:aspect-video">
                {/* Animated chapter progress bar */}
                <div className="absolute inset-x-0 top-0 z-20 grid grid-cols-4 gap-1 p-3 sm:p-4">
                  {REEL_CHAPTERS.map((item, idx) => (
                    <div
                      key={item.id}
                      className="h-1 overflow-hidden rounded-full bg-white/15"
                    >
                      {idx < activeIndex ? (
                        <div className="h-full w-full bg-[var(--color-accent-lime)]" />
                      ) : idx === activeIndex ? (
                        <motion.div
                          key={`${item.id}-${playing}`}
                          initial={{ width: "0%" }}
                          animate={{ width: playing ? "100%" : "35%" }}
                          transition={{
                            duration: playing ? CHAPTER_DURATION_MS / 1000 : 0.3,
                            ease: "linear",
                          }}
                          className="h-full bg-[var(--color-accent-lime)]"
                        />
                      ) : null}
                    </div>
                  ))}
                </div>

                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                  className="relative flex h-full min-h-[320px] w-full flex-col justify-between gap-5 p-5 pt-9 sm:min-h-0 sm:p-10 sm:pt-12"
                  style={{
                    backgroundImage: `radial-gradient(circle at 75% 25%, ${chapter.accent}2e, #0b0b0b 55%, #000000 100%)`,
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
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] tracking-wider text-white/85 uppercase backdrop-blur-sm sm:text-[11px]">
                      <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent-lime)]" />
                      {chapter.discipline}
                    </span>
                    <span className="font-mono text-[11px] text-white/50 tabular-nums sm:text-xs">
                      {chapter.code}
                    </span>
                  </div>

                  <div className="relative my-auto max-w-2xl space-y-3">
                    <h3 className="font-[family-name:var(--font-big-shoulders)] text-4xl leading-[0.88] font-extrabold tracking-tight text-white uppercase sm:text-6xl md:text-7xl">
                      {chapter.title}
                    </h3>
                    <p className="text-xs leading-relaxed font-light text-white/75 sm:text-base">
                      {chapter.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {chapter.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive transport & case study link */}
                  <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={prevChapter}
                        aria-label="Previous chapter"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/80 transition-colors hover:border-white/35 hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlaying((p) => !p)}
                        aria-label={playing ? "Pause reel" : "Play reel"}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--color-accent-lime)] px-3.5 font-mono text-[10px] font-bold tracking-wider text-black uppercase"
                      >
                        {playing ? (
                          <>
                            <Pause className="h-3 w-3 fill-current" />
                            <span>Playing</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 fill-current" />
                            <span>Paused</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={nextChapter}
                        aria-label="Next chapter"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/80 transition-colors hover:border-white/35 hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <Link
                      href={`/projects/${chapter.slug}`}
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-1.5 font-mono text-[11px] font-medium text-white transition-colors hover:border-[var(--color-accent-lime)] hover:bg-[var(--color-accent-lime)] hover:text-black"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            )}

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
                        ? "border-[var(--color-accent-lime)]/60 bg-white/[0.08] text-white"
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

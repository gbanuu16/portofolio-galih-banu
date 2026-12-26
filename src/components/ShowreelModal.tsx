"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useLenis } from "./SmoothScroll";

interface ShowreelVideo {
  id: string;
  youtubeId: string;
  code: string;
  title: string;
  tag: string;
  summary: string;
  caseStudyHref: string;
}

const SHOWREEL_VIDEOS: ShowreelVideo[] = [
  {
    id: "gbanu-kapal",
    youtubeId: "zaO3lwdpxZ8",
    code: "01 · @GBANU16",
    title: "Kenapa Susi ledakkan 556 kapal pencuri ikan, bukan dilelang?",
    tag: "3D Animation Short",
    summary:
      "3D animated storytelling short published on @gbanu16 combining character motion, kinetic pacing, and synchronized captions.",
    caseStudyHref: "/projects/pzn-algorithm-motion-reels",
  },
  {
    id: "gbanu-bambu",
    youtubeId: "Bc0mC06v67o",
    code: "02 · @GBANU16",
    title: "Tol di atas laut pakai 10 juta bambu, kok nggak lapuk?",
    tag: "3D Cartoon Short",
    summary:
      "Original animated explainer short on @gbanu16 demonstrating visual storytelling and expressive 3D motion staging.",
    caseStudyHref: "/projects/pzn-algorithm-motion-reels",
  },
  {
    id: "openclaw",
    youtubeId: "u2d7P0wLOyY",
    code: "03 · AI EDIT",
    title: "Berkenalan dengan OpenClaw untuk Pemula",
    tag: "AI Editing · Motion",
    summary:
      "AI-assisted talking-head edit with automated pacing, kinetic visual callouts, and clean editorial motion graphics.",
    caseStudyHref: "/projects/ai-video-production-pipeline",
  },
  {
    id: "claude-pemula",
    youtubeId: "L3e_wP_hAlE",
    code: "04 · AI EDIT",
    title: "Belajar AI Claude untuk Pemula",
    tag: "AI Explainer · Pipeline",
    summary:
      "Script-to-render educational video produced with code-driven overlays, synchronized captions, and crisp chapter framing.",
    caseStudyHref: "/projects/ai-video-production-pipeline",
  },
  {
    id: "chatgpt-gemini-claude",
    youtubeId: "eopuMbWn9mw",
    code: "05 · AI EDIT",
    title: "ChatGPT vs Gemini vs Claude. Bagusan Mana?",
    tag: "Comparison · Motion",
    summary:
      "Side-by-side AI model breakdown edited with dynamic comparison graphics, tight retention pacing, and color grading.",
    caseStudyHref: "/projects/ai-video-production-pipeline",
  },
  {
    id: "ai-chatbot-agentic",
    youtubeId: "099RY8yJkv8",
    code: "06 · AI EDIT",
    title: "Perbedaan AI, Chatbot dan Agentic AI",
    tag: "Concept Visual · AI Video",
    summary:
      "Visual storytelling explaining AI vs Chatbot vs Agentic AI with modular motion diagrams built through the AI video pipeline.",
    caseStudyHref: "/projects/ai-video-production-pipeline",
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
            className="absolute inset-0 bg-black/85 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="pixel-panel relative z-10 max-h-[92dvh] w-full max-w-4xl overflow-y-auto overscroll-contain border-[var(--color-accent-lime)]/60 shadow-[8px_8px_0_#000000]"
          >
            {/* Dark Pixel Window Header */}
            <div className="flex items-center justify-between gap-3 border-b-2 border-white/15 bg-[#151828] px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="animate-pixel-blink h-2.5 w-2.5 shrink-0 bg-[var(--color-accent)]" />
                <span className="font-pixel truncate text-[10px] tracking-[0.16em] text-white/85 uppercase sm:text-xs">
                  SHOWREEL_PLAYER.EXE — @GBANU16 &amp; @AI-ZAMAN-NOW
                </span>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close showreel"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border-2 border-[var(--color-accent)] bg-[var(--color-accent)] text-white shadow-[2px_2px_0_#000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <X className="h-4 w-4" />
              </button>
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
            <div className="flex flex-col justify-between gap-3 border-t-2 border-white/12 bg-[#0d0f18] px-4 py-4 sm:flex-row sm:items-center sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white sm:text-base">
                  {activeVideo.title}
                </p>
                <p className="mt-0.5 text-xs text-white/60">
                  {activeVideo.summary}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <Link
                  href={activeVideo.caseStudyHref}
                  onClick={() => setOpen(false)}
                  className="pixel-btn-lime gap-1.5 px-3.5 py-2 font-pixel text-[10px] font-bold tracking-wider uppercase"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* 6-episode cartridge selector bar */}
            <div className="grid grid-cols-1 gap-2 border-t-2 border-white/12 bg-[#07070b] p-4 sm:grid-cols-2 lg:grid-cols-3">
              {SHOWREEL_VIDEOS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer border-2 p-3 text-left transition-all ${
                      isActive
                        ? "border-[var(--color-accent-lime)] bg-[#14182a] text-white shadow-[3px_3px_0_#e8ff00]"
                        : "border-white/12 bg-[#0d0f18] text-white/60 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-pixel text-[9px] tracking-wider uppercase opacity-80">
                      <span
                        className={
                          isActive ? "text-[var(--color-accent-lime)]" : ""
                        }
                      >
                        {item.code}
                      </span>
                      {isActive && (
                        <Play className="h-3 w-3 fill-current text-[var(--color-accent-lime)]" />
                      )}
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-snug font-medium">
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

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "./SmoothScroll";

const PRELOADER_SESSION_KEY = "gb_preloader_seen_v1";

const GREETINGS = [
  "Halo",
  "Hello",
  "Bonjour",
  "Ciao",
  "Hola",
  "こんにちは",
  "안녕하세요",
  "Hallo",
  "Olá",
  "مرحبا",
  "Selamat Datang",
];

export function Preloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const lenisRef = useLenis();

  useEffect(() => {
    setDimension({ width: window.innerWidth, height: window.innerHeight });

    // Only play the greeting intro on Home, once per browser session
    if (pathname !== "/") return;
    try {
      if (sessionStorage.getItem(PRELOADER_SESSION_KEY) === "1") return;
      sessionStorage.setItem(PRELOADER_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private browsing
    }
    setVisible(true);
  }, [pathname]);

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (visible) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      return () => {
        lenis?.start();
        document.body.style.overflow = "";
      };
    }
    lenis?.start();
    document.body.style.overflow = "";
  }, [visible, lenisRef]);

  useEffect(() => {
    if (!visible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      const quickTimer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(quickTimer);
    }

    if (index >= GREETINGS.length - 1) {
      const doneTimer = setTimeout(() => setVisible(false), 550);
      return () => clearTimeout(doneTimer);
    }

    const delay = index === 0 ? 750 : 145;
    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [index, visible]);

  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height + 260} 0 ${dimension.height} L0 0`;
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height} L0 0`;

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100dvh",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1], delay: 0.1 },
          }}
          className="fixed inset-0 z-[100] flex h-[100dvh] items-center justify-center bg-[#0a0a0a]"
        >
          {/* Multilingual greeting text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex items-center gap-3.5 px-6 text-white"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_16px_rgba(255,46,46,0.8)]" />
            <span className="font-sans text-3xl font-light tracking-tight sm:text-5xl md:text-6xl">
              {GREETINGS[index]}
            </span>
          </motion.div>

          {/* Subtle progress counter & skip button */}
          <div className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-10 flex items-center gap-4 sm:right-10 sm:bottom-8">
            <span className="font-mono text-[11px] tracking-[0.25em] text-white/35 tabular-nums">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(GREETINGS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-widest text-white/50 uppercase transition-colors hover:border-white/35 hover:text-white"
            >
              Skip
            </button>
          </div>

          {/* Curved bottom curtain SVG */}
          {dimension.width > 0 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-[calc(100%+260px)] w-full fill-[#0a0a0a]"
            >
              <motion.path
                initial={{ d: initialPath }}
                exit={{
                  d: targetPath,
                  transition: {
                    duration: 0.75,
                    ease: [0.76, 0, 0.24, 1],
                    delay: 0.1,
                  },
                }}
              />
            </svg>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

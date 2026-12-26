"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PixelAvatarSprite } from "@/components/pixel/PixelSprites";
import { useLenis } from "./SmoothScroll";

const PRELOADER_SESSION_KEY = "gb_preloader_pixel_v2";

const GREETINGS = [
  "HALO",
  "HELLO",
  "BONJOUR",
  "CIAO",
  "HOLA",
  "こんにちは",
  "안녕하세요",
  "SELAMAT DATANG",
];

export function Preloader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const lenisRef = useLenis();

  useEffect(() => {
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
      const quickTimer = setTimeout(() => setVisible(false), 260);
      return () => clearTimeout(quickTimer);
    }

    if (index >= GREETINGS.length - 1) {
      const doneTimer = setTimeout(() => setVisible(false), 480);
      return () => clearTimeout(doneTimer);
    }

    const delay = index === 0 ? 550 : 140;
    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [index, visible]);

  const progressBlocks = Math.round(((index + 1) / GREETINGS.length) * 12);

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100dvh",
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="bg-pixel-grid fixed inset-0 z-[100] flex h-[100dvh] flex-col items-center justify-center bg-[#07070b] px-6"
        >
          <div className="pixel-scanlines pointer-events-none absolute inset-0 opacity-45" />

          <div className="pixel-panel relative z-10 w-full max-w-md border-[var(--color-accent-lime)]/60 p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between border-b-2 border-white/15 pb-3 font-pixel text-[10px] tracking-widest text-white/60 uppercase">
              <span>GBANU.OS // BOOT</span>
              <span className="text-[var(--color-accent-lime)]">
                {String(index + 1).padStart(2, "0")}/
                {String(GREETINGS.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-4 py-3">
              <PixelAvatarSprite size={44} className="shrink-0" />
              <div className="min-w-0">
                <p className="font-pixel text-[10px] text-[var(--color-accent-cyan)] uppercase">
                  LOADING PIXEL REALM...
                </p>
                <p className="mt-1 truncate font-[family-name:var(--font-big-shoulders)] text-3xl font-bold text-[var(--color-accent-lime)] sm:text-4xl">
                  {GREETINGS[index]}
                </p>
              </div>
            </div>

            {/* Segmented 12-block retro loading bar */}
            <div className="mt-5 grid grid-cols-12 gap-1 border-2 border-white/15 bg-[#07070b] p-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className={`h-3 w-full ${
                    i < progressBlocks
                      ? "bg-[var(--color-accent-lime)]"
                      : "bg-white/[0.06]"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="pixel-btn fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-10 cursor-pointer px-3.5 py-1.5 font-pixel text-[10px] tracking-widest text-white/75 uppercase sm:right-10 sm:bottom-8"
          >
            SKIP &gt;&gt;
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

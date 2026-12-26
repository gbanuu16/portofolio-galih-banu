"use client";

import { useRef, useState, type MouseEvent, type TouchEvent } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { CircularText } from "@/components/CircularText";
import { HeroBackground } from "@/components/home/HeroBackground";
import {
  PixelIcon,
  PixelSparkle,
} from "@/components/pixel/PixelSprites";

const FIRST_LINE = Array.from("GALIH");
const SECOND_LINE = Array.from("BANU");

const HERO_CHIPS = [
  { label: "WEB DEV", color: "text-[var(--color-accent-lime)]" },
  { label: "GRAPHIC", color: "text-[var(--color-accent-cyan)]" },
  { label: "3D MOTION", color: "text-[var(--color-accent)]" },
  { label: "AI VIDEO", color: "text-white" },
];

export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 45 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const firstLineX = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const secondLineX = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const openShowreel = () => {
    document.dispatchEvent(new CustomEvent("open-showreel"));
  };

  const updateSpot = (clientX: number, clientY: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    updateSpot(e.clientX, e.clientY, e.currentTarget);
  };

  const handleTouchMove = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    updateSpot(touch.clientX, touch.clientY, e.currentTarget);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between gap-6 overflow-hidden bg-transparent px-4 pt-[max(5.5rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] text-center sm:px-6 md:px-10 md:pt-24 md:pb-10 lg:px-14 lg:pb-12"
    >
      {/* Dark Pixel Studio Backdrop + Stepped HUD Target Frames */}
      <HeroBackground spot={spot} scrollYProgress={scrollYProgress} />

      {/* Center hero lockup */}
      <div className="relative z-10 my-auto flex w-full flex-col items-center justify-center py-4 sm:py-6">
        {/* Retro Pixel Class Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="mb-5 inline-flex max-w-[92vw] items-center gap-2.5 border-2 border-[var(--color-accent-lime)]/45 bg-[#0d0f18]/90 px-3.5 py-1.5 shadow-[4px_4px_0_#000000] sm:mb-7 sm:px-4"
        >
          <PixelSparkle color="#e8ff00" size={14} className="shrink-0" />
          <span className="font-pixel truncate text-[10px] tracking-[0.16em] text-white/90 uppercase sm:text-xs">
            CREATIVE TECHNOLOGIST // PIXEL STUDIO
          </span>
          <span className="animate-pixel-blink h-2.5 w-1.5 shrink-0 bg-[var(--color-accent-lime)]" />
        </motion.div>

        {/* Colossal two-line Dark Pixel Display Name with stepped 3D pixel extrusion */}
        <motion.h1
          style={{
            fontSize: "clamp(3.6rem, min(18vw, 21svh), 15.5rem)",
            lineHeight: "0.86",
            letterSpacing: "0.02em",
            opacity: heroOpacity,
            scale: heroScale,
          }}
          className="pixel-text-extrude w-full select-none font-[family-name:var(--font-big-shoulders)] font-bold text-[var(--color-accent-lime)] uppercase"
        >
          <motion.span
            style={{ x: firstLineX }}
            className="flex items-center justify-center"
          >
            {FIRST_LINE.map((char, idx) => (
              <motion.span
                key={`first-${idx}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.04 + idx * 0.045,
                  ease: [0.23, 1, 0.32, 1],
                }}
                whileHover={{
                  y: -14,
                  color: "#38ffd6",
                  transition: { type: "spring", stiffness: 460, damping: 18 },
                }}
                className="inline-block cursor-default px-[0.015em]"
              >
                {char}
              </motion.span>
            ))}
          </motion.span>

          <motion.span
            style={{ x: secondLineX }}
            className="flex items-center justify-center"
          >
            {SECOND_LINE.map((char, idx) => (
              <motion.span
                key={`second-${idx}`}
                initial={{ opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.18 + idx * 0.045,
                  ease: [0.23, 1, 0.32, 1],
                }}
                whileHover={{
                  y: -14,
                  color: "#ff2e4c",
                  transition: { type: "spring", stiffness: 460, damping: 18 },
                }}
                className="inline-block cursor-default px-[0.015em]"
              >
                {char}
              </motion.span>
            ))}
          </motion.span>
        </motion.h1>

        {/* Pixel Skill Chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:mt-8"
        >
          {HERO_CHIPS.map((chip) => (
            <span
              key={chip.label}
              className={`border-2 border-white/15 bg-[#0d0f18]/90 px-3 py-1 font-pixel text-[10px] tracking-[0.14em] uppercase shadow-[3px_3px_0_#000000] ${chip.color}`}
            >
              {chip.label}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom controls row */}
      <div className="relative z-10 flex w-full max-w-[1440px] flex-col items-center justify-between gap-5 sm:flex-row sm:items-end">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="flex flex-col items-center gap-3 sm:items-start"
        >
          <button
            type="button"
            onClick={openShowreel}
            data-cursor="PLAY"
            className="pixel-btn-lime group cursor-pointer gap-2.5 px-5 py-3 font-pixel text-xs font-bold tracking-[0.14em] uppercase"
          >
            <PixelIcon kind="play" size={14} />
            <span>Play Showreel</span>
          </button>
          <p className="font-mono text-[10px] tracking-[0.18em] text-white/55 uppercase">
            &gt; PRESS START · FULL-STACK × 3D MOTION × AI VIDEO
          </p>
        </motion.div>

        {/* Right: Floating Pixel CRT Emblem + Circular Work Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center gap-4"
        >
          <div className="pixel-panel animate-pixel-bob hidden items-center gap-3 border-[var(--color-accent-cyan)]/40 p-2 sm:flex">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-white/15 bg-[#07070b]">
              <Image
                src="/images/pixel/tech-emblem.jpg"
                alt="Dark Pixel CRT Cube Emblem"
                fill
                sizes="56px"
                className="pixelated object-cover"
              />
            </div>
            <div className="pr-2 text-left">
              <p className="font-pixel text-[9px] text-[var(--color-accent-cyan)] uppercase">
                UNIT // 01
              </p>
              <p className="mt-0.5 font-mono text-[11px] font-semibold text-white">
                CRT_CORE
              </p>
              <p className="font-mono text-[9px] text-white/45">
                READY · 2026
              </p>
            </div>
          </div>

          <div className="origin-center scale-[0.78] sm:origin-bottom-right sm:scale-[0.88] lg:scale-100">
            <CircularText text="AVAILABLE * FOR * WORK * " size={132} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

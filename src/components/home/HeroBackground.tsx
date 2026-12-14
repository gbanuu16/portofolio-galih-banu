"use client";

import { motion, type MotionValue, useTransform } from "framer-motion";

interface HeroBackgroundProps {
  spot: { x: number; y: number };
  scrollYProgress: MotionValue<number>;
}

/**
 * Signature kinetic geometric backdrop behind the Home Hero typography:
 * - Dual-tone mouse-reactive studio spotlight aura
 * - Scroll-linked concentric rotating orbital rings with precision ticks & orbiting nodes
 * - Floating editorial HUD crosshair markers
 */
export function HeroBackground({ spot, scrollYProgress }: HeroBackgroundProps) {
  const ringsScale = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const ringsOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const ringParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Enhanced interactive dual-tone mouse-following aura */}
      <div
        className="absolute inset-0 opacity-80 transition-[background] duration-300"
        style={{
          background: `radial-gradient(640px circle at ${spot.x}% ${spot.y}%, rgba(232, 255, 0, 0.12), transparent 62%), radial-gradient(460px circle at ${100 - spot.x}% ${100 - spot.y}%, rgba(255, 46, 46, 0.08), transparent 65%)`,
        }}
      />

      {/* Concentric editorial orbital rings centered behind GALIH BANU */}
      <motion.div
        style={{ scale: ringsScale, opacity: ringsOpacity, y: ringParallaxY }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {/* Outer slow clockwise ring */}
        <svg
          viewBox="0 0 900 900"
          className="animate-orbit-slow h-[min(92vw,840px)] w-[min(92vw,840px)] opacity-55"
          fill="none"
        >
          <circle
            cx="450"
            cy="450"
            r="418"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="1"
            strokeDasharray="4 12"
          />
          <circle
            cx="450"
            cy="450"
            r="356"
            stroke="rgba(232, 255, 0, 0.14)"
            strokeWidth="1"
            strokeDasharray="90 210"
          />
          {/* Orbiting neon-lime beacon */}
          <circle cx="450" cy="32" r="4" fill="#e8ff00" />
          <circle cx="450" cy="32" r="11" fill="rgba(232, 255, 0, 0.22)" />
          {/* Opposite subtle white beacon */}
          <circle cx="450" cy="868" r="2.5" fill="rgba(255, 255, 255, 0.55)" />
        </svg>

        {/* Inner counter-rotating ring */}
        <svg
          viewBox="0 0 600 600"
          className="animate-orbit-reverse absolute h-[min(64vw,540px)] w-[min(64vw,540px)] opacity-60"
          fill="none"
        >
          <circle
            cx="300"
            cy="300"
            r="268"
            stroke="rgba(255, 255, 255, 0.07)"
            strokeWidth="1"
          />
          <circle
            cx="300"
            cy="300"
            r="236"
            stroke="rgba(255, 46, 46, 0.24)"
            strokeWidth="1.2"
            strokeDasharray="48 160"
          />
          {/* Cardinal precision tick marks */}
          <line x1="300" y1="22" x2="300" y2="40" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <line x1="300" y1="560" x2="300" y2="578" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <line x1="22" y1="300" x2="40" y2="300" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <line x1="560" y1="300" x2="578" y2="300" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          {/* Orbiting crimson spark */}
          <circle cx="568" cy="300" r="3.5" fill="#ff2e2e" />
          <circle cx="568" cy="300" r="10" fill="rgba(255, 46, 46, 0.24)" />
        </svg>
      </motion.div>

      {/* Subtle floating studio HUD markers */}
      <div className="animate-float-slow absolute top-28 left-8 hidden items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-white/30 uppercase md:flex lg:left-14">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent-lime)] shadow-[0_0_8px_#e8ff00]" />
        <span>FRAME // 60FPS</span>
      </div>

      <div
        className="animate-float-slow absolute top-28 right-8 hidden items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-white/30 uppercase md:flex lg:right-14"
        style={{ animationDelay: "-3.2s" }}
      >
        <span>GRID φ 1.618</span>
        <span className="text-[var(--color-accent)]">+</span>
      </div>

      {/* Soft bottom vignette so hero transitions cleanly into About */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.65) 100%)",
        }}
      />
    </div>
  );
}

"use client";

import Image from "next/image";
import { motion, type MotionValue, useTransform } from "framer-motion";
import { PixelSparkle } from "@/components/pixel/PixelSprites";

interface HeroBackgroundProps {
  spot: { x: number; y: number };
  scrollYProgress: MotionValue<number>;
}

/**
 * Dark Pixel Hero Backdrop:
 * - Atmospheric 16-bit dark pixel art studio workstation scene (subtle blended layer)
 * - Stepped pixel HUD geometric targeting frame & orbiting pixel beacons
 * - Interactive dual-tone phosphor mouse spotlight
 * - Corner pixel telemetry HUD markers
 */
export function HeroBackground({ spot, scrollYProgress }: HeroBackgroundProps) {
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 1.16]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Atmospheric Dark Pixel Studio Workstation backdrop */}
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-0 opacity-[0.22]"
      >
        <Image
          src="/images/pixel/studio-workstation.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pixelated object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(7, 7, 11, 0.42) 0%, rgba(7, 7, 11, 0.88) 72%, #07070b 100%)",
          }}
        />
      </motion.div>

      {/* 2. Interactive dual-tone phosphor spotlight */}
      <div
        className="absolute inset-0 opacity-85 transition-[background] duration-200"
        style={{
          background: `radial-gradient(560px circle at ${spot.x}% ${spot.y}%, rgba(232, 255, 0, 0.13), transparent 62%), radial-gradient(420px circle at ${100 - spot.x}% ${100 - spot.y}%, rgba(56, 255, 214, 0.08), transparent 64%)`,
        }}
      />

      {/* 3. Stepped Pixel HUD Targeting Frames behind GALIH BANU */}
      <motion.div
        style={{ scale: frameScale, opacity: frameOpacity, y: parallaxY }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {/* Outer rotating stepped pixel square frame */}
        <svg
          viewBox="0 0 800 800"
          shapeRendering="crispEdges"
          className="animate-orbit-slow h-[min(86vw,760px)] w-[min(86vw,760px)] opacity-50"
          fill="none"
        >
          <rect
            x="90"
            y="90"
            width="620"
            height="620"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="2"
            strokeDasharray="12 16"
          />
          {/* Pixel corner blocks */}
          <rect x="84" y="84" width="14" height="14" fill="#e8ff00" />
          <rect x="702" y="84" width="14" height="14" fill="#38ffd6" />
          <rect x="84" y="702" width="14" height="14" fill="#ff2e4c" />
          <rect x="702" y="702" width="14" height="14" fill="#e8ff00" />
        </svg>

        {/* Inner counter-rotating stepped pixel diamond frame */}
        <svg
          viewBox="0 0 560 560"
          shapeRendering="crispEdges"
          className="animate-orbit-reverse absolute h-[min(60vw,500px)] w-[min(60vw,500px)] opacity-55"
          fill="none"
        >
          <rect
            x="70"
            y="70"
            width="420"
            height="420"
            stroke="rgba(232, 255, 0, 0.22)"
            strokeWidth="2"
            strokeDasharray="24 24"
          />
          <rect x="274" y="62" width="12" height="12" fill="#e8ff00" />
          <rect x="274" y="486" width="12" height="12" fill="#ff2e4c" />
          <rect x="62" y="274" width="12" height="12" fill="#38ffd6" />
          <rect x="486" y="274" width="12" height="12" fill="#e8ff00" />
        </svg>
      </motion.div>

      {/* 4. Floating Dark Pixel HUD Corner Telemetry */}
      <div className="animate-pixel-bob absolute top-24 left-6 hidden items-center gap-2 border-2 border-white/15 bg-[#0d0f18]/85 px-3 py-1.5 font-pixel text-[10px] tracking-[0.16em] text-white/75 uppercase shadow-[3px_3px_0_#000] md:flex lg:left-12">
        <span className="animate-pixel-blink inline-block h-2 w-2 bg-[var(--color-accent-lime)]" />
        <span>SYS.ONLINE // 60FPS</span>
      </div>

      <div
        className="animate-pixel-bob absolute top-24 right-6 hidden items-center gap-2 border-2 border-white/15 bg-[#0d0f18]/85 px-3 py-1.5 font-pixel text-[10px] tracking-[0.16em] text-white/75 uppercase shadow-[3px_3px_0_#000] md:flex lg:right-12"
        style={{ animationDelay: "-1.6s" }}
      >
        <PixelSparkle color="#38ffd6" size={12} />
        <span>DARK_PIXEL v2.6</span>
      </div>

      {/* Bottom dark vignette into pixel dither divider */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(7, 7, 11, 0.92) 100%)",
        }}
      />
    </div>
  );
}

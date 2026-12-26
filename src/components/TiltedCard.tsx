"use client";

import { useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PixelCornerBrackets, PixelSparkle } from "@/components/pixel/PixelSprites";

interface TiltedCardProps {
  name: string;
  role: string;
  caption?: string;
  imageSrc?: string;
}

export function TiltedCard({
  name,
  role,
  caption = "YUP! THAT'S ME",
  imageSrc,
}: TiltedCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, scale: 1 });
  const [glare, setGlare] = useState({ x: 50, y: 30 });
  const [hovered, setHovered] = useState(false);

  const updateTiltFromPoint = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;
    const offsetX = clientX - rect.left - rect.width / 2;
    const offsetY = clientY - rect.top - rect.height / 2;
    const rotateY = Math.max(-14, Math.min(14, (offsetX / (rect.width / 2)) * 12));
    const rotateX = Math.max(-14, Math.min(14, -(offsetY / (rect.height / 2)) * 12));
    setTilt({ rotateX, rotateY, scale: 1.03 });
    setGlare({
      x: Math.max(0, Math.min(100, relX * 100)),
      y: Math.max(0, Math.min(100, relY * 100)),
    });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    updateTiltFromPoint(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    setHovered(true);
    updateTiltFromPoint(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    updateTiltFromPoint(touch.clientX, touch.clientY);
  };

  const handleReset = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
    setGlare({ x: 50, y: 30 });
  };

  return (
    <figure
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleReset}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleReset}
      onTouchCancel={handleReset}
      style={{ perspective: 900 }}
      className="relative mx-auto w-full max-w-[360px]"
    >
      <motion.div
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          scale: tilt.scale,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] w-full overflow-hidden border-2 border-[var(--color-accent-lime)]/65 bg-[#0d0f18] shadow-[8px_8px_0_#000000]"
      >
        {imageSrc ? (
          <>
            {/* Base portrait */}
            <Image
              src={imageSrc}
              alt={`Portrait of ${name}`}
              fill
              sizes="(max-width: 640px) 92vw, 360px"
              priority
              className="object-cover object-top contrast-[1.06] saturate-[1.04] transition-transform duration-500"
            />

            {/* Dark pixel phosphor rim & framing vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 88% 12%, rgba(232, 255, 0, 0.2), transparent 42%), radial-gradient(circle at 10% 90%, rgba(255, 46, 76, 0.22), transparent 46%), linear-gradient(180deg, rgba(7,7,11,0.42) 0%, transparent 22%, transparent 66%, rgba(7,7,11,0.82) 100%)",
              }}
            />

            {/* Subtle CRT pixel scanline sheen */}
            <div
              aria-hidden="true"
              className="pixel-scanlines pointer-events-none absolute inset-0 opacity-30"
            />

            {/* Interactive holographic pixel spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: hovered ? 0.52 : 0.14,
                background: `radial-gradient(240px circle at ${glare.x}% ${glare.y}%, rgba(232, 255, 0, 0.28), rgba(56, 255, 214, 0.12) 45%, transparent 72%)`,
                mixBlendMode: "screen",
              }}
            />

            {/* Crisp Pixel Art HUD Overlay (sparkles, stepped brackets & crosshairs) */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 360 450"
              fill="none"
              shapeRendering="crispEdges"
              animate={{
                x: -tilt.rotateY * 0.4,
                y: tilt.rotateX * 0.4,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Pixel corner brackets */}
              <rect x="16" y="16" width="20" height="3" fill="#e8ff00" />
              <rect x="16" y="16" width="3" height="20" fill="#e8ff00" />
              <rect x="324" y="16" width="20" height="3" fill="#38ffd6" />
              <rect x="341" y="16" width="3" height="20" fill="#38ffd6" />
              <rect x="16" y="431" width="20" height="3" fill="#ff2e4c" />
              <rect x="16" y="414" width="3" height="20" fill="#ff2e4c" />
              <rect x="324" y="431" width="20" height="3" fill="#e8ff00" />
              <rect x="341" y="414" width="3" height="20" fill="#e8ff00" />

              {/* Top-left pixel sparkle cluster */}
              <rect x="44" y="72" width="4" height="20" fill="#e8ff00" />
              <rect x="36" y="80" width="20" height="4" fill="#e8ff00" />
              <rect x="44" y="80" width="4" height="4" fill="#ffffff" />
              <rect x="64" y="64" width="6" height="6" fill="#38ffd6" />

              {/* Right-edge stepped pixel signal bars */}
              <rect x="318" y="84" width="16" height="4" fill="#e8ff00" />
              <rect x="324" y="94" width="10" height="4" fill="#ff2e4c" />
              <rect x="312" y="104" width="22" height="4" fill="#38ffd6" />

              {/* Left-edge pixel dither ticks */}
              <rect x="20" y="210" width="6" height="6" fill="#e8ff00" />
              <rect x="20" y="224" width="6" height="6" fill="#ffffff" opacity="0.65" />
              <rect x="20" y="238" width="6" height="6" fill="#ff2e4c" />

              {/* Bottom pixel accent rule */}
              <rect x="26" y="408" width="96" height="4" fill="#e8ff00" />
              <rect x="128" y="408" width="22" height="4" fill="#ff2e4c" />
              <rect x="156" y="408" width="8" height="4" fill="#38ffd6" />
            </motion.svg>

            {/* Top Dark Pixel Cartridge HUD */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between"
            >
              <span className="font-pixel inline-flex items-center gap-1.5 border border-white/25 bg-[#07070b]/85 px-2.5 py-1 text-[9px] tracking-[0.16em] text-white uppercase">
                <span className="animate-pixel-blink h-2 w-2 bg-[var(--color-accent)]" />
                REC · 2026
              </span>
              <span className="font-pixel border border-[var(--color-accent-lime)]/60 bg-[#07070b]/85 px-2.5 py-1 text-[9px] tracking-[0.14em] text-[var(--color-accent-lime)] uppercase">
                P1 // GB
              </span>
            </div>

            {/* Bottom-left pixel label */}
            <motion.span
              aria-hidden="true"
              animate={{ opacity: hovered ? 0.15 : 0.95, y: hovered ? 4 : 0 }}
              transition={{ duration: 0.2 }}
              className="font-pixel pointer-events-none absolute bottom-14 left-6 flex items-center gap-1.5 border border-white/20 bg-[#07070b]/85 px-2.5 py-1 text-[10px] text-white"
            >
              <PixelSparkle color="#e8ff00" size={11} />
              <span>CREATIVE_TECH.EXE</span>
            </motion.span>
          </>
        ) : (
          <div className="bg-pixel-grid relative flex h-full w-full flex-col justify-between p-7 text-white">
            <PixelCornerBrackets color="#e8ff00" size={12} />
            <div className="relative flex items-center justify-between">
              <span className="font-pixel border border-white/20 bg-[#07070b] px-3 py-1 text-[10px] text-white/75 uppercase">
                AVATAR
              </span>
              <span className="h-2.5 w-2.5 bg-[var(--color-accent-lime)]" />
            </div>

            <div className="relative my-auto flex flex-col items-center text-center">
              <div className="flex h-28 w-28 items-center justify-center border-2 border-[var(--color-accent-lime)] bg-[#141726] font-[family-name:var(--font-big-shoulders)] text-6xl font-bold text-[var(--color-accent-lime)] shadow-[4px_4px_0_#ff2e4c]">
                GB
              </div>
              <p className="mt-5 font-[family-name:var(--font-big-shoulders)] text-4xl font-bold text-white uppercase">
                {name}
              </p>
              <p className="font-pixel mt-1 text-[10px] tracking-[0.18em] text-white/55 uppercase">
                {role}
              </p>
            </div>

            <div className="relative flex items-center justify-between border-t-2 border-white/15 pt-4 font-pixel text-[10px] text-white/45">
              <span>PORTRAIT · 2026</span>
              <span>3D TILT</span>
            </div>
          </div>
        )}

        {/* Hover floating pixel caption tag */}
        <motion.figcaption
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.2 }}
          className="font-pixel pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 border-2 border-black bg-[#e8ff00] px-4 py-1.5 text-[10px] font-bold whitespace-nowrap text-black uppercase shadow-[3px_3px_0_#ff2e4c]"
        >
          {caption}
        </motion.figcaption>
      </motion.div>
    </figure>
  );
}

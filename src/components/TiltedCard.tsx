"use client";

import { useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface TiltedCardProps {
  name: string;
  role: string;
  caption?: string;
  imageSrc?: string;
}

export function TiltedCard({
  name,
  role,
  caption = "Yup! That's Me",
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
        className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-black/15 bg-[#0d0d0d] shadow-2xl"
      >
        {imageSrc ? (
          <>
            {/* Base portrait with subtle editorial color-grade */}
            <Image
              src={imageSrc}
              alt={`Portrait of ${name}`}
              fill
              sizes="(max-width: 640px) 92vw, 360px"
              priority
              className="object-cover object-top contrast-[1.06] saturate-[1.04] transition-transform duration-500"
            />

            {/* Subtle editorial color wash, rim lighting & framing vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 88% 12%, rgba(232, 255, 0, 0.22), transparent 42%), radial-gradient(circle at 10% 90%, rgba(255, 46, 46, 0.24), transparent 46%), linear-gradient(180deg, rgba(0,0,0,0.34) 0%, transparent 22%, transparent 66%, rgba(0,0,0,0.72) 100%)",
              }}
            />

            {/* Fine cinema film-grain overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 140 140' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`,
                backgroundSize: "140px 140px",
              }}
            />

            {/* Interactive holographic / glossy print light sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: hovered ? 0.5 : 0.16,
                background: `radial-gradient(260px circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.28), rgba(232, 255, 0, 0.08) 42%, transparent 72%)`,
                mixBlendMode: "screen",
              }}
            />

            {/* Hand-drawn editorial doodles / scribbles ("coretan") with subtle parallax */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 360 450"
              fill="none"
              animate={{
                x: -tilt.rotateY * 0.45,
                y: tilt.rotateX * 0.45,
                scale: hovered ? 1.02 : 1,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="pointer-events-none absolute inset-0 h-full w-full"
              style={{
                filter: hovered
                  ? "drop-shadow(0 0 8px rgba(232, 255, 0, 0.45))"
                  : "drop-shadow(0 2px 6px rgba(0, 0, 0, 0.45))",
              }}
            >
              {/* Camera viewfinder corner brackets */}
              <path
                d="M18 36 V18 H36 M324 18 H342 V36 M18 414 V432 H36 M324 432 H342 V414"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Top-left sketchy 4-point neon-lime sparkle star */}
              <motion.path
                d="M52 72 Q55 92 74 96 Q55 100 52 120 Q49 100 30 96 Q49 92 52 72 Z"
                stroke="#e8ff00"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="rgba(232, 255, 0, 0.16)"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
              />

              {/* Top-left mini sketchy lightning zig-zag */}
              <motion.path
                d="M78 60 L92 50 L87 64 L103 54"
                stroke="#ffffff"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.35 }}
              />

              {/* Top-right curved kinetic motion halo strokes */}
              <motion.path
                d="M254 44 C284 42, 314 64, 326 98"
                stroke="#e8ff00"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeDasharray="10 7"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.2 }}
              />
              <motion.path
                d="M276 62 C294 66, 308 80, 314 100"
                stroke="#ff2e2e"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
              />

              {/* Top-right hand-drawn cross + dots */}
              <motion.path
                d="M312 126 L324 138 M324 126 L312 138"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.85 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
              />
              <circle cx="294" cy="116" r="3" fill="#e8ff00" />
              <circle cx="332" cy="112" r="2.2" fill="#ff2e2e" />

              {/* Left-margin organic scribble loop & playful pointer */}
              <motion.path
                d="M28 192 C16 206, 46 218, 26 234 C14 244, 42 256, 34 274"
                stroke="rgba(255,255,255,0.78)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.85 }}
                viewport={{ once: true }}
                transition={{ duration: 0.95, delay: 0.45 }}
              />
              <motion.path
                d="M44 268 C58 264, 68 256, 76 246 M68 245 L77 245 L75 254"
                stroke="#e8ff00"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.65 }}
              />

              {/* Bottom-left sketchy double swoosh underline */}
              <motion.path
                d="M26 392 C64 382, 108 398, 152 386"
                stroke="#e8ff00"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, delay: 0.35 }}
              />
              <motion.path
                d="M36 401 C72 394, 104 405, 134 396"
                stroke="#ff2e2e"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.9 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.55 }}
              />

              {/* Bottom-right sketchy loop star & chalk marks */}
              <motion.path
                d="M294 374 C308 358, 332 368, 322 386 C312 402, 288 396, 298 378 C306 364, 330 374, 336 394"
                stroke="rgba(255,255,255,0.82)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.85 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, delay: 0.5 }}
              />
              <circle cx="276" cy="396" r="3" fill="#e8ff00" />
            </motion.svg>

            {/* Minimal top editorial HUD pills */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-white/90 uppercase backdrop-blur-md">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-accent)] shadow-[0_0_8px_#ff2e2e]" />
                REC · 2026
              </span>
              <span className="rounded-full border border-white/20 bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[var(--color-accent-lime)] uppercase backdrop-blur-md">
                GB // 01
              </span>
            </div>

            {/* Handwritten doodle note bottom-left (fades subtly when hover pill rises) */}
            <motion.span
              aria-hidden="true"
              animate={{ opacity: hovered ? 0.25 : 0.95, y: hovered ? 4 : 0 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute bottom-12 left-6 -rotate-3 font-[family-name:var(--font-cedarville)] text-2xl text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
            >
              creative tech.
            </motion.span>
          </>
        ) : (
          <div
            className="relative flex h-full w-full flex-col justify-between p-7 text-white"
            style={{
              backgroundImage:
                "radial-gradient(circle at 75% 20%, rgba(232,255,0,0.22), rgba(20,20,20,0.92) 55%, #070707 100%)",
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
              }}
            />
            <div className="relative flex items-center justify-between">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] tracking-widest text-white/70 uppercase">
                Portrait
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent-lime)]" />
            </div>

            <div className="relative my-auto flex flex-col items-center text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] font-[family-name:var(--font-big-shoulders)] text-6xl font-extrabold tracking-tight text-[var(--color-accent-lime)]">
                GB
              </div>
              <p className="mt-5 font-[family-name:var(--font-big-shoulders)] text-4xl font-extrabold tracking-tight text-white uppercase">
                {name}
              </p>
              <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-white/50 uppercase">
                {role}
              </p>
            </div>

            <div className="relative flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] text-white/40">
              <span>public/images/portrait.png</span>
              <span>3D TILT</span>
            </div>
          </div>
        )}

        {/* Hover floating caption pill */}
        <motion.figcaption
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-[#e8ff00] px-4 py-1.5 font-mono text-xs font-semibold whitespace-nowrap text-black shadow-lg"
        >
          {caption}
        </motion.figcaption>
      </motion.div>
    </figure>
  );
}

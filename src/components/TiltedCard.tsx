"use client";

import { useRef, useState, type MouseEvent } from "react";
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
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    const rotateY = (offsetX / (rect.width / 2)) * 12;
    const rotateX = -(offsetY / (rect.height / 2)) * 12;
    setTilt({ rotateX, rotateY, scale: 1.03 });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return (
    <figure
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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
        className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-black/10 bg-[#0d0d0d] shadow-2xl"
      >
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={`Portrait of ${name}`}
            fill
            className="object-cover"
          />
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

"use client";

import { motion } from "framer-motion";
import { PixelSparkle } from "@/components/pixel/PixelSprites";

interface CircularTextProps {
  text?: string;
  size?: number;
  className?: string;
}

export function CircularText({
  text = "AVAILABLE * FOR * WORK * ",
  size = 132,
  className = "",
}: CircularTextProps) {
  const letters = Array.from(text);

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* Center static pixel sparkle beacon */}
      <div className="pointer-events-none absolute flex h-9 w-9 items-center justify-center border-2 border-[var(--color-accent-lime)] bg-[#0d0f18] shadow-[3px_3px_0_#ff2e4c]">
        <PixelSparkle color="#e8ff00" size={16} />
      </div>

      <motion.div
        aria-label={text}
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{ width: size, height: size }}
        className="relative"
      >
        {letters.map((letter, idx) => {
          const angle = (360 / letters.length) * idx;
          return (
            <span
              key={`${letter}-${idx}`}
              style={{
                transform: `rotate(${angle}deg)`,
                transformOrigin: `0 ${size / 2}px`,
              }}
              className={`font-pixel absolute top-0 left-1/2 text-[10px] font-bold tracking-widest uppercase ${
                letter === "*"
                  ? "text-[var(--color-accent)]"
                  : "text-white/90"
              }`}
            >
              {letter}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}

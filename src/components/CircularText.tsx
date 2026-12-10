"use client";

import { motion } from "framer-motion";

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
    <motion.div
      aria-label={text}
      animate={{ rotate: 360 }}
      transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      style={{ width: size, height: size }}
      className={`relative select-none rounded-full ${className}`}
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
            className="absolute top-0 left-1/2 font-mono text-[11px] font-semibold tracking-widest text-white uppercase"
          >
            {letter}
          </span>
        );
      })}
    </motion.div>
  );
}

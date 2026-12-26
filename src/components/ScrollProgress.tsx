"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="print:hidden pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[4px] origin-left bg-[repeating-linear-gradient(90deg,#e8ff00_0px,#e8ff00_10px,#07070b_10px,#07070b_12px,#ff2e4c_12px,#ff2e4c_22px,#07070b_22px,#07070b_24px)]"
    />
  );
}

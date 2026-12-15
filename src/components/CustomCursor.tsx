"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const ringX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled) {
        setLabel(labelled.getAttribute("data-cursor"));
        setHovering(true);
        return;
      }

      setLabel(null);
      const interactive = target?.closest("a, button, input, textarea, [role='button']");
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <>
      {/* Trailing magnetic ring / action pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: label ? 76 : hovering ? 46 : 30,
          height: label ? 32 : hovering ? 46 : 30,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className={`print:hidden pointer-events-none fixed top-0 left-0 z-[95] flex items-center justify-center rounded-full ${
          label
            ? "bg-[var(--color-accent-lime)] text-black shadow-lg"
            : "border border-white/60 mix-blend-difference"
        }`}
      >
        {label && (
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase">
            {label}
          </span>
        )}
      </motion.div>

      {/* Crisp center dot */}
      {!label && (
        <motion.div
          aria-hidden="true"
          style={{
            x: rawX,
            y: rawY,
            translateX: "-50%",
            translateY: "-50%",
          }}
          animate={{
            opacity: visible ? 1 : 0,
            scale: hovering ? 0.4 : 1,
          }}
          transition={{ duration: 0.15 }}
          className="print:hidden pointer-events-none fixed top-0 left-0 z-[96] h-1.5 w-1.5 rounded-full bg-[var(--color-accent-lime)]"
        />
      )}
    </>
  );
}

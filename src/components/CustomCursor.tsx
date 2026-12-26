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

  const boxX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const boxY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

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
      const interactive = target?.closest(
        "a, button, input, textarea, [role='button']"
      );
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
      {/* Crisp square Dark Pixel reticle / action badge */}
      <motion.div
        aria-hidden="true"
        style={{
          x: boxX,
          y: boxY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: label ? 82 : hovering ? 38 : 24,
          height: label ? 28 : hovering ? 38 : 24,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className={`print:hidden pointer-events-none fixed top-0 left-0 z-[95] flex items-center justify-center ${
          label
            ? "border-2 border-black bg-[var(--color-accent-lime)] text-black shadow-[3px_3px_0_#ff2e4c]"
            : "border-2 border-[var(--color-accent-lime)]/80 bg-[var(--color-accent-lime)]/[0.06]"
        }`}
      >
        {label && (
          <span className="font-pixel text-[10px] font-bold tracking-[0.14em] uppercase">
            [{label}]
          </span>
        )}
      </motion.div>

      {/* Square 4px pixel center dot */}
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
            scale: hovering ? 0.5 : 1,
          }}
          transition={{ duration: 0.12 }}
          className="print:hidden pointer-events-none fixed top-0 left-0 z-[96] h-1.5 w-1.5 bg-[var(--color-accent-lime)]"
        />
      )}
    </>
  );
}

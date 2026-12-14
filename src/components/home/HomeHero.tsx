"use client";

import { useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { CircularText } from "@/components/CircularText";
import { HeroBackground } from "@/components/home/HeroBackground";

const FIRST_LINE = Array.from("GALIH");
const SECOND_LINE = Array.from("BANU");

export function HomeHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 45 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const firstLineX = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const secondLineX = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const openShowreel = () => {
    document.dispatchEvent(new CustomEvent("open-showreel"));
  };

  const updateSpot = (clientX: number, clientY: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    updateSpot(e.clientX, e.clientY, e.currentTarget);
  };

  const handleTouchMove = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    updateSpot(touch.clientX, touch.clientY, e.currentTarget);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-transparent px-4 pt-[max(5.5rem,env(safe-area-inset-top))] pb-[max(3.5rem,env(safe-area-inset-bottom))] text-center md:pt-20 md:pb-20"
    >
      {/* Kinetic geometric orbital rings, HUD markers & dual-tone mouse aura */}
      <HeroBackground spot={spot} scrollYProgress={scrollYProgress} />

      {/* Golden Ratio eyebrow (tracking = 1 / phi^3 = 0.236em) */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{ letterSpacing: "var(--tracking-eyebrow)" }}
        className="relative z-10 mb-5 font-mono text-xs text-white/60 uppercase sm:mb-6 sm:text-sm"
      >
        Crafting Digital Experiences &amp; Visual Stories
      </motion.p>

      {/* Colossal two-line kinetic display name with Golden Ratio tracking (0.034em) & leading (0.854) */}
      <motion.h1
        style={{
          fontSize: "clamp(5.25rem, 25vw, 24.5rem)",
          lineHeight: "var(--leading-display)",
          letterSpacing: "var(--tracking-display)",
          opacity: heroOpacity,
          scale: heroScale,
        }}
        className="relative z-10 w-full select-none font-[family-name:var(--font-big-shoulders)] font-black text-[var(--color-accent-lime)] uppercase"
      >
        <motion.span
          style={{ x: firstLineX }}
          className="flex items-center justify-center"
        >
          {FIRST_LINE.map((char, idx) => (
            <motion.span
              key={`first-${idx}`}
              initial={{ opacity: 0, y: 56 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.05 + idx * 0.045,
                ease: [0.23, 1, 0.32, 1],
              }}
              whileHover={{
                y: -14,
                scaleY: 1.05,
                color: "#ffffff",
                transition: { type: "spring", stiffness: 420, damping: 18 },
              }}
              className="inline-block cursor-default px-[0.014em]"
            >
              {char}
            </motion.span>
          ))}
        </motion.span>

        <motion.span
          style={{ x: secondLineX }}
          className="flex items-center justify-center"
        >
          {SECOND_LINE.map((char, idx) => (
            <motion.span
              key={`second-${idx}`}
              initial={{ opacity: 0, y: 64 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.2 + idx * 0.045,
                ease: [0.23, 1, 0.32, 1],
              }}
              whileHover={{
                y: -14,
                scaleY: 1.05,
                color: "#ffffff",
                transition: { type: "spring", stiffness: 420, damping: 18 },
              }}
              className="inline-block cursor-default px-[0.014em]"
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </motion.h1>

      {/* Bottom-left Play Showreel trigger + Golden Ratio tracked role label */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.38 }}
        className="relative z-10 mt-10 flex flex-col items-center gap-3 md:absolute md:bottom-12 md:left-10 md:mt-0 md:items-start lg:bottom-14 lg:left-14"
      >
        <button
          type="button"
          onClick={openShowreel}
          data-cursor="PLAY"
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 font-mono text-xs text-white uppercase backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-accent-lime)] hover:bg-[var(--color-accent-lime)] hover:text-black"
          style={{ letterSpacing: "var(--tracking-mono)" }}
        >
          <Play className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:scale-110" />
          <span>Play Showreel</span>
        </button>
        <p
          style={{ letterSpacing: "var(--tracking-eyebrow)" }}
          className="font-mono text-[10px] text-white/45 uppercase"
        >
          Software · Graphic · Motion · AI Video
        </p>
      </motion.div>

      {/* Rotating circular badge bottom-right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.42 }}
        className="relative z-10 mt-6 scale-[0.82] sm:scale-100 md:absolute md:right-12 md:bottom-12 md:mt-0 lg:right-16 lg:bottom-14"
      >
        <CircularText text="AVAILABLE * FOR * WORK * " size={140} />
      </motion.div>
    </section>
  );
}

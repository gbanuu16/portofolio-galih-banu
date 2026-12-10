"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { CircularText } from "@/components/CircularText";

export function HomeHero() {
  const openShowreel = () => {
    document.dispatchEvent(new CustomEvent("open-showreel"));
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black px-4 pt-20 pb-20 text-center">
      {/* Subtle top tagline */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="mb-3 font-mono text-xs tracking-[0.36em] text-white/60 uppercase sm:mb-4 sm:text-sm"
      >
        Crafting Digital Experiences &amp; Visual Stories
      </motion.p>

      {/* Colossal two-line neon lime condensed display name */}
      <motion.h1
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
        style={{ fontSize: "clamp(8.5rem, 32vw, 25rem)" }}
        className="w-full select-none font-[family-name:var(--font-big-shoulders)] leading-[0.80] font-black tracking-[-0.02em] text-[var(--color-accent-lime)] uppercase"
      >
        <span className="block">GALIH</span>
        <span className="block">BANU</span>
      </motion.h1>

      {/* Bottom-left Play Showreel trigger + role label */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.3 }}
        className="mt-10 flex flex-col items-center gap-3 md:absolute md:bottom-12 md:left-10 md:mt-0 md:items-start lg:bottom-14 lg:left-14"
      >
        <button
          type="button"
          onClick={openShowreel}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 font-mono text-xs tracking-[0.2em] text-white uppercase backdrop-blur-sm transition-all duration-300 hover:border-[var(--color-accent-lime)] hover:bg-[var(--color-accent-lime)] hover:text-black"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Play Showreel</span>
        </button>
        <p className="font-mono text-[10px] tracking-[0.24em] text-white/40 uppercase">
          Software · Graphic · Motion · AI Video
        </p>
      </motion.div>

      {/* Rotating circular badge bottom-right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="mt-8 md:absolute md:right-12 md:bottom-12 md:mt-0 lg:right-16 lg:bottom-14"
      >
        <CircularText text="AVAILABLE * FOR * WORK * " size={140} />
      </motion.div>
    </section>
  );
}

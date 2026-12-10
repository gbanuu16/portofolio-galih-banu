"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { CircularText } from "@/components/CircularText";

export function HomeHero() {
  const openShowreel = () => {
    document.dispatchEvent(new CustomEvent("open-showreel"));
  };

  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black px-4 pt-24 pb-16 text-center">
      {/* Subtle top tagline */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="mb-4 font-mono text-[11px] tracking-[0.38em] text-white/55 uppercase sm:mb-6 sm:text-xs"
      >
        Crafting Digital Experiences &amp; Visual Stories
      </motion.p>

      {/* Giant two-line neon lime condensed display name */}
      <motion.h1
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
        className="select-none font-[family-name:var(--font-big-shoulders)] text-[clamp(5.8rem,22vw,17.5rem)] leading-[0.82] font-black tracking-tight text-[var(--color-accent-lime)] uppercase"
      >
        <span className="block">GALIH</span>
        <span className="block">BANU</span>
      </motion.h1>

      {/* Subtle role ribbon + Play Showreel CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.28 }}
        className="mt-8 flex flex-col items-center gap-5"
      >
        <p className="font-mono text-[11px] tracking-[0.26em] text-white/45 uppercase">
          Software Engineer · Graphic &amp; Motion Designer · AI-Native Video
        </p>
        <button
          type="button"
          onClick={openShowreel}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs tracking-[0.2em] text-white/85 uppercase transition-all duration-300 hover:border-[var(--color-accent-lime)] hover:bg-[var(--color-accent-lime)] hover:text-black"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Play Showreel (2026)</span>
        </button>
      </motion.div>

      {/* Rotating circular badge bottom-right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="mt-10 md:absolute md:right-12 md:bottom-12 md:mt-0 lg:right-16 lg:bottom-14"
      >
        <CircularText text="AVAILABLE * FOR * WORK * " size={136} />
      </motion.div>
    </section>
  );
}

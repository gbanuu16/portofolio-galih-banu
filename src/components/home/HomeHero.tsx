"use client";

import { motion } from "framer-motion";
import { CircularText } from "@/components/CircularText";

export function HomeHero() {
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

      {/* Subtle role ribbon below name on small screens */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.28 }}
        className="mt-8 font-mono text-[11px] tracking-[0.26em] text-white/40 uppercase"
      >
        Software Engineer · Graphic &amp; Motion Designer · AI-Native Video
      </motion.p>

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

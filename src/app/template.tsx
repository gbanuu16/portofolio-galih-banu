"use client";

import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useLenis } from "@/components/SmoothScroll";

export default function Template({ children }: { children: ReactNode }) {
  const lenisRef = useLenis();

  useEffect(() => {
    lenisRef?.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [lenisRef]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

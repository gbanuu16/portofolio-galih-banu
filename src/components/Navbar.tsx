"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Magnet } from "./Magnet";
import { useLenis } from "./SmoothScroll";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const lenisRef = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (!menuOpen) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    lenis?.stop();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, lenisRef]);

  const openCommandPalette = () => {
    document.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      {/* Fixed minimalist top-left magnetic command button */}
      <div className="print:hidden fixed top-[max(1.25rem,env(safe-area-inset-top))] left-[max(1rem,env(safe-area-inset-left))] z-40 sm:left-6 md:top-8 md:left-10">
        <Magnet>
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            title="Command Palette (⌘K)"
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-all duration-300 ${
              scrolled
                ? "border-white/15 bg-black/75 text-white/80 backdrop-blur-md hover:border-white/35 hover:text-white"
                : "border-white/10 bg-white/[0.03] text-white/80 hover:border-white/30 hover:text-white"
            }`}
          >
            <Command className="h-4 w-4" />
          </button>
        </Magnet>
      </div>

      {/* Center minimalist signature squiggle mark */}
      <div className="print:hidden pointer-events-none fixed top-[max(1.1rem,env(safe-area-inset-top))] left-1/2 z-30 -translate-x-1/2 md:top-7">
        <Link
          href="/"
          aria-label={siteConfig.name}
          className={`pointer-events-auto inline-flex items-center justify-center rounded-full border px-3.5 py-1.5 transition-all duration-300 ${
            scrolled
              ? "border-white/15 bg-black/75 text-white backdrop-blur-md"
              : "border-transparent bg-transparent text-white/85 hover:text-white"
          }`}
        >
          <svg
            width="54"
            height="34"
            viewBox="0 0 100 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M16 44 Q 28 12, 48 30 T 84 20"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M42 26 Q 54 38, 66 26"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </Link>
      </div>

      {/* Fixed top-right magnetic 2-bar menu trigger */}
      <div className="print:hidden fixed top-[max(1.25rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-40 sm:right-6 md:top-8 md:right-10">
        <Magnet>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className={`group relative flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-[6px] rounded-full border transition-all duration-300 ${
              scrolled
                ? "border-white/15 bg-black/75 backdrop-blur-md hover:border-white/40"
                : "border-white/10 bg-white/[0.03] hover:border-white/30"
            }`}
          >
            <span className="h-[2px] w-6 bg-white transition-all duration-300 group-hover:w-7" />
            <span className="h-[2px] w-6 bg-white transition-all duration-300 group-hover:w-4" />
          </button>
        </Magnet>
      </div>

      {/* Animated backdrop + slide-out navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            />

            <motion.aside
              aria-label="Primary navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 38 }}
              className="absolute top-0 right-0 flex h-[100dvh] w-full flex-col justify-between overflow-y-auto overscroll-contain border-l border-white/10 bg-[#121212] px-6 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8 md:w-[560px] md:px-14 md:py-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.28em] text-white/40 uppercase">
                  Navigation
                </span>
                <motion.button
                  type="button"
                  initial={{ scale: 0.6, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0.6, rotate: 90 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-transform duration-300 hover:scale-105"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>

              <nav className="my-10 space-y-2">
                {siteConfig.navLinks.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 36 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 + idx * 0.05,
                        duration: 0.45,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`group flex items-baseline justify-between py-1.5 font-[family-name:var(--font-big-shoulders)] text-5xl font-bold tracking-tight uppercase transition-colors duration-200 md:text-6xl ${
                          isActive
                            ? "text-[var(--color-accent-lime)]"
                            : "text-white hover:text-[var(--color-accent-lime)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="font-mono text-xs tracking-[0.2em] text-white/50">
                            ACTIVE
                          </span>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
                className="border-t border-white/10 pt-6"
              >
                <p className="mb-4 font-mono text-xs tracking-[0.25em] text-white/40 uppercase">
                  Socials
                </p>
                <div className="flex flex-wrap gap-5">
                  {siteConfig.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-white/65 transition-colors hover:text-white"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

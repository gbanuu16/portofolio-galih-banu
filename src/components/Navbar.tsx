"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { PixelBrandMark, PixelWindowBar } from "@/components/pixel/PixelSprites";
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
      {/* Fixed top-left dark pixel command button */}
      <div className="print:hidden fixed top-[max(1rem,env(safe-area-inset-top))] left-[max(1rem,env(safe-area-inset-left))] z-40 sm:left-6 md:top-7 md:left-10">
        <Magnet>
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open command palette"
            title="Command Palette (⌘K)"
            className={`pixel-btn flex h-11 cursor-pointer items-center gap-2 px-3 ${
              scrolled
                ? "bg-[#0d0f18]/95 text-white"
                : "bg-[#0d0f18]/85 text-white/90"
            }`}
          >
            <Command className="h-3.5 w-3.5 text-[var(--color-accent-lime)]" />
            <span className="font-pixel hidden text-[10px] tracking-widest uppercase sm:inline">
              CMD
            </span>
          </button>
        </Magnet>
      </div>

      {/* Center Dark Pixel Brand Cartridge */}
      <div className="print:hidden pointer-events-none fixed top-[max(1rem,env(safe-area-inset-top))] left-1/2 z-30 -translate-x-1/2 md:top-7">
        <Link
          href="/"
          aria-label={siteConfig.name}
          className={`pointer-events-auto inline-flex items-center gap-2.5 border-2 px-3.5 py-2 transition-all duration-150 ${
            scrolled
              ? "border-white/20 bg-[#0d0f18]/95 shadow-[4px_4px_0_#000000]"
              : "border-white/15 bg-[#0d0f18]/80 shadow-[3px_3px_0_#000000] hover:border-[var(--color-accent-lime)]"
          }`}
        >
          <PixelBrandMark className="h-5 w-9" />
          <span className="font-pixel hidden text-[10px] tracking-[0.18em] text-white/60 uppercase sm:inline">
            OS.26
          </span>
        </Link>
      </div>

      {/* Fixed top-right pixel menu button */}
      <div className="print:hidden fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-40 sm:right-6 md:top-7 md:right-10">
        <Magnet>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="pixel-btn group relative flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] bg-[#0d0f18]/95"
          >
            <span className="h-[2px] w-5 bg-[var(--color-accent-lime)] transition-all duration-150 group-hover:w-6" />
            <span className="h-[2px] w-5 bg-white transition-all duration-150 group-hover:w-3.5" />
          </button>
        </Magnet>
      </div>

      {/* Dark Pixel Terminal Slide-Out Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
            />

            <motion.aside
              aria-label="Primary navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="bg-pixel-checker absolute top-0 right-0 flex h-[100dvh] w-full flex-col justify-between overflow-y-auto overscroll-contain border-l-2 border-[var(--color-accent-lime)]/60 shadow-[-8px_0_0_#000000] md:w-[540px]"
            >
              <div>
                <PixelWindowBar
                  title="NAV_MENU.EXE"
                  tag="ONLINE"
                  accent="lime"
                />

                <div className="flex items-center justify-between px-6 pt-6 sm:px-8 md:px-12">
                  <span className="font-pixel text-[11px] tracking-[0.22em] text-white/50 uppercase">
                    SELECT STAGE //
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-[var(--color-accent)] bg-[var(--color-accent)] text-white shadow-[3px_3px_0_#000] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <nav className="my-8 space-y-2 px-6 sm:px-8 md:px-12">
                {siteConfig.navLinks.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + idx * 0.04,
                        duration: 0.35,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`group flex items-center justify-between border-2 px-4 py-2.5 font-[family-name:var(--font-big-shoulders)] text-3xl font-bold uppercase transition-all duration-100 sm:text-4xl md:text-5xl ${
                          isActive
                            ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] text-black shadow-[4px_4px_0_#ff2e4c]"
                            : "border-white/10 bg-[#0d0f18]/80 text-white hover:border-[var(--color-accent-lime)] hover:bg-[#14182a] hover:text-[var(--color-accent-lime)] hover:shadow-[4px_4px_0_#e8ff00]"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-pixel text-xs opacity-60">
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        <span className="font-pixel text-[10px] tracking-widest">
                          {isActive ? "[NOW]" : ">>"}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.3 }}
                className="border-t-2 border-white/15 bg-[#07070b]/90 px-6 py-6 sm:px-8 md:px-12"
              >
                <p className="font-pixel mb-3 text-[10px] tracking-[0.22em] text-white/45 uppercase">
                  EXTERNAL LINKS
                </p>
                <div className="flex flex-wrap gap-3">
                  {siteConfig.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pixel-btn gap-1.5 px-3 py-1.5 font-mono text-xs text-white/80 hover:text-[var(--color-accent-lime)]"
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

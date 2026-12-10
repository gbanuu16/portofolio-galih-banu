"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Command, X } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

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
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const openCommandPalette = () => {
    document.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <>
      {/* Fixed minimalist top-left command button */}
      <div className="fixed top-6 left-4 z-40 sm:left-6 md:top-8 md:left-10">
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
      </div>

      {/* Center brand mark */}
      <div className="pointer-events-none fixed top-7 left-1/2 z-30 -translate-x-1/2 md:top-9">
        <Link
          href="/"
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-[0.28em] uppercase transition-all duration-300 ${
            scrolled
              ? "border-white/15 bg-black/75 text-white/80 backdrop-blur-md"
              : "border-transparent bg-transparent text-white/60 hover:text-white"
          }`}
        >
          <span>{siteConfig.name}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
        </Link>
      </div>

      {/* Fixed top-right 2-bar menu trigger */}
      <div className="fixed top-6 right-4 z-40 sm:right-6 md:top-8 md:right-10">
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
      </div>

      {/* Backdrop + slide-out navigation drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50">
          <div
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <aside
            aria-label="Primary navigation"
            className="absolute top-0 right-0 flex h-full w-full flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#121212] px-8 py-10 md:w-[560px] md:px-14"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tracking-[0.28em] text-white/40 uppercase">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-transform duration-300 hover:scale-105"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-10 space-y-2">
              {siteConfig.navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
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
                );
              })}
            </nav>

            <div className="border-t border-white/10 pt-6">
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
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

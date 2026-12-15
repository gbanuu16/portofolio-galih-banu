"use client";

import { useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Maximize2,
  X,
} from "lucide-react";
import type { ProjectGalleryItem } from "@/data/projects";
import { useLenis } from "./SmoothScroll";

interface ProjectImageGalleryProps {
  items: ProjectGalleryItem[];
  summary?: string;
}

export function ProjectImageGallery({
  items,
  summary,
}: ProjectImageGalleryProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ["All", ...unique];
  }, [items]);

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);
  const lenisRef = useLenis();

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const safeIndex = Math.min(activeIndex, Math.max(filteredItems.length - 1, 0));
  const current = filteredItems[safeIndex] ?? items[0];

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? filteredItems.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev >= filteredItems.length - 1 ? 0 : prev + 1
    );
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || filteredItems.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) handlePrev();
    else handleNext();
  };

  useEffect(() => {
    const lenis = lenisRef?.current;
    if (!lightboxOpen) {
      lenis?.start();
      document.body.style.overflow = "";
      return;
    }

    lenis?.stop();
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev <= 0 ? filteredItems.length - 1 : prev - 1
        );
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev >= filteredItems.length - 1 ? 0 : prev + 1
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, filteredItems.length, lenisRef]);

  if (!current) return null;

  const isWide = current.aspect === "wide";

  return (
    <div className="space-y-4">
      {/* Filter bar + catalog metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? items.length
                : items.filter((item) => item.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-all sm:px-3.5 sm:text-[11px] ${
                  isActive
                    ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-semibold text-black"
                    : "border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white"
                }`}
              >
                {category}{" "}
                <span className={isActive ? "opacity-75" : "opacity-45"}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {summary && (
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white/65 uppercase">
            <Layers className="h-3.5 w-3.5 text-[var(--color-accent-lime)]" />
            <span>{summary}</span>
          </div>
        )}
      </div>

      {/* Main studio showcase frame (supports touch swipe left/right) */}
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#090909] shadow-2xl sm:rounded-3xl">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex h-[280px] w-full touch-pan-y items-center justify-center bg-[#f4f4f1] sm:h-[460px] md:h-[580px]"
        >
          <Image
            key={current.src}
            src={current.src}
            alt={`${current.title} — ${current.tag}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1152px"
            className={`transition-all duration-500 ${
              isWide ? "object-contain p-2 sm:p-4" : "object-contain p-3 sm:p-6"
            }`}
          />

          {/* Slide counter badge */}
          <div className="pointer-events-none absolute top-4 left-4 rounded-full border border-black/10 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white uppercase backdrop-blur-md">
            {String(safeIndex + 1).padStart(2, "0")} /{" "}
            {String(filteredItems.length).padStart(2, "0")}
          </div>

          {/* Fullscreen zoom button */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Inspect image fullscreen"
            className="absolute top-4 right-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-black/10 bg-black/75 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white uppercase backdrop-blur-md transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Inspect</span>
          </button>

          {/* Prev / Next arrows */}
          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous catalog sample"
                className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-all hover:border-[var(--color-accent-lime)] hover:bg-black hover:text-[var(--color-accent-lime)] sm:left-4 sm:h-11 sm:w-11"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next catalog sample"
                className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition-all hover:border-[var(--color-accent-lime)] hover:bg-black hover:text-[var(--color-accent-lime)] sm:right-4 sm:h-11 sm:w-11"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </>
          )}
        </div>

        {/* Editorial caption bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#090909] px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--color-accent-lime)] uppercase">
              {current.tag}
            </p>
            <div className="mt-1 flex items-center gap-2.5">
              {current.swatch && (
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/25 shadow-sm"
                  style={{ backgroundColor: current.swatch }}
                />
              )}
              <p className="text-sm font-semibold text-white sm:text-base">
                {current.title}
              </p>
            </div>
            {current.caption && (
              <p className="mt-1 text-xs font-light text-white/55">
                {current.caption}
              </p>
            )}
          </div>

          {filteredItems.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] text-white/80 transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] text-white/80 transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)]"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Interactive lookbook thumbnail strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filteredItems.map((item, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group cursor-pointer overflow-hidden rounded-2xl border text-left transition-all ${
                isActive
                  ? "border-[var(--color-accent-lime)]/75 bg-white/[0.07] text-white shadow-[0_0_24px_rgba(232,255,0,0.12)]"
                  : "border-white/[0.08] bg-white/[0.02] text-white/65 hover:border-white/25 hover:text-white"
              }`}
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#f4f4f1]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 220px"
                  className={`transition-transform duration-500 group-hover:scale-105 ${
                    item.aspect === "wide"
                      ? "object-contain p-1.5"
                      : "object-cover object-top"
                  }`}
                />
                {isActive && (
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[var(--color-accent-lime)] shadow-[0_0_8px_#e8ff00]" />
                )}
              </div>
              <div className="p-3">
                <p className="truncate font-mono text-[9px] tracking-wider text-white/45 uppercase">
                  {item.tag}
                </p>
                <div className="mt-1 flex items-center gap-1.5">
                  {item.swatch && (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/25"
                      style={{ backgroundColor: item.swatch }}
                    />
                  )}
                  <p className="truncate text-xs font-medium">{item.title}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/92 p-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0a] shadow-2xl sm:rounded-3xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                {current.swatch && (
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-white/25"
                    style={{ backgroundColor: current.swatch }}
                  />
                )}
                <span className="truncate text-xs font-semibold text-white sm:text-sm">
                  {current.title}
                </span>
                <span className="hidden shrink-0 font-mono text-[10px] tracking-wider text-white/45 uppercase sm:inline">
                  · {current.tag}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white/80 transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative h-[64dvh] w-full touch-pan-y bg-[#f4f4f1] sm:h-[74dvh]"
            >
              <Image
                src={current.src}
                alt={current.title}
                fill
                sizes="100vw"
                className="object-contain p-3 sm:p-6"
              />
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-4 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/75 text-white transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute top-1/2 right-4 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/75 text-white transition-colors hover:border-[var(--color-accent-lime)] hover:text-[var(--color-accent-lime)]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

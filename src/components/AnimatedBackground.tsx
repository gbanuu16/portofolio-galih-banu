"use client";

import { useEffect, useRef } from "react";

interface PixelParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  blinkPhase: number;
  blinkSpeed: number;
  tone: "white" | "lime" | "crimson" | "cyan";
}

interface TrailCell {
  gx: number;
  gy: number;
  alpha: number;
  tone: "lime" | "cyan" | "crimson";
}

/**
 * Global Dark Pixel Ambient Backdrop:
 * 1. Crisp 24px/120px dark-pixel grid
 * 2. Interactive HTML5 Canvas with snapped pixel stars + cursor-lit pixel grid trail
 * 3. Pixel signal scan-beams & subtle non-intrusive CRT scanlines
 */
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const CELL = 24;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let prevWidth = width;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationId = 0;
    let isVisible = !document.hidden;

    const trailMap = new Map<string, TrailCell>();

    const createParticles = (w: number, h: number): PixelParticle[] => {
      const count = w < 640 ? 34 : w < 1024 ? 54 : 78;
      const items: PixelParticle[] = [];

      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        const tone: PixelParticle["tone"] =
          roll < 0.22
            ? "lime"
            : roll < 0.36
              ? "cyan"
              : roll < 0.48
                ? "crimson"
                : "white";

        items.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.24,
          vy: -(Math.random() * 0.28 + 0.08),
          size: tone === "white" ? (Math.random() < 0.65 ? 2 : 4) : 4,
          baseAlpha:
            tone === "white"
              ? Math.random() * 0.32 + 0.14
              : Math.random() * 0.45 + 0.28,
          blinkPhase: Math.random() * Math.PI * 2,
          blinkSpeed: Math.random() * 0.03 + 0.012,
          tone,
        });
      }
      return items;
    };

    let particles = createParticles(width, height);

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const widthChanged = Math.abs(nextWidth - prevWidth) > 10;

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;

      if (widthChanged) {
        prevWidth = nextWidth;
        particles = createParticles(width, height);
      }
    };

    resize();

    const addTrailAt = (clientX: number, clientY: number) => {
      const gx = Math.floor(clientX / CELL);
      const gy = Math.floor(clientY / CELL);
      const key = `${gx}:${gy}`;
      const existing = trailMap.get(key);
      if (existing) {
        existing.alpha = 0.24;
      } else {
        const roll = Math.random();
        trailMap.set(key, {
          gx,
          gy,
          alpha: 0.22,
          tone: roll < 0.62 ? "lime" : roll < 0.85 ? "cyan" : "crimson",
        });
      }
      if (trailMap.size > 48) {
        const firstKey = trailMap.keys().next().value;
        if (firstKey) trailMap.delete(firstKey);
      }
    };

    const onMouseMove = (e: MouseEvent) => addTrailAt(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      addTrailAt(touch.clientX, touch.clientY);
    };
    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    const toneRgba = (tone: PixelParticle["tone"], alpha: number) => {
      if (tone === "lime") return `rgba(232, 255, 0, ${alpha})`;
      if (tone === "cyan") return `rgba(56, 255, 214, ${alpha})`;
      if (tone === "crimson") return `rgba(255, 46, 76, ${alpha})`;
      return `rgba(235, 240, 255, ${alpha})`;
    };

    const render = () => {
      animationId = window.requestAnimationFrame(render);
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      // 1. Fade and draw cursor-illuminated pixel grid cells
      for (const [key, cell] of trailMap.entries()) {
        cell.alpha -= 0.008;
        if (cell.alpha <= 0.01) {
          trailMap.delete(key);
          continue;
        }
        const x = cell.gx * CELL;
        const y = cell.gy * CELL;
        ctx.fillStyle = toneRgba(cell.tone, cell.alpha * 0.55);
        ctx.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
        ctx.strokeStyle = toneRgba(cell.tone, cell.alpha * 1.15);
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, CELL - 1, CELL - 1);
      }

      // 2. Crisp snapped rising pixel stars
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.blinkPhase += p.blinkSpeed;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -8) p.x = width + 8;
        else if (p.x > width + 8) p.x = -8;
        if (p.y < -8) p.y = height + 8;
        else if (p.y > height + 8) p.y = -8;

        // Quantize brightness & coordinates for true pixel-art feel
        const stepPulse = Math.sin(p.blinkPhase) > 0 ? 1 : 0.45;
        const alpha = Math.min(0.95, p.baseAlpha * stepPulse);
        const sx = Math.round(p.x / 2) * 2;
        const sy = Math.round(p.y / 2) * 2;

        ctx.fillStyle = toneRgba(p.tone, alpha);
        ctx.fillRect(sx, sy, p.size, p.size);

        // Occasional tiny pixel cross-sparkle on larger accent pixels
        if (p.tone !== "white" && stepPulse === 1) {
          ctx.fillStyle = toneRgba(p.tone, alpha * 0.35);
          ctx.fillRect(sx - 2, sy + 1, 2, 2);
          ctx.fillRect(sx + p.size, sy + 1, 2, 2);
          ctx.fillRect(sx + 1, sy - 2, 2, 2);
          ctx.fillRect(sx + 1, sy + p.size, 2, 2);
        }
      }
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchstart", onTouchMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07070b] print:hidden"
    >
      {/* 1. Deep dark-pixel phosphor ambient corners (subtle, crisp dark base) */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background:
            "radial-gradient(circle at 12% 14%, rgba(232, 255, 0, 0.08), transparent 40%), radial-gradient(circle at 88% 82%, rgba(255, 46, 76, 0.08), transparent 42%), radial-gradient(circle at 78% 18%, rgba(56, 255, 214, 0.06), transparent 36%)",
        }}
      />

      {/* 2. Crisp 24px / 120px Pixel Engineering Grid */}
      <div
        className="bg-pixel-grid absolute inset-0 opacity-90"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 82% at 50% 45%, #000 42%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 82% at 50% 45%, #000 42%, transparent 100%)",
        }}
      />

      {/* 3. Pixel Data Pulse Beams aligned to grid */}
      <div
        className="animate-beam-x absolute top-[24%] left-0 h-[2px] w-[140px] sm:w-[240px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #e8ff00 50%, transparent 100%)",
        }}
      />
      <div
        className="animate-beam-y absolute top-0 left-[15%] h-[140px] w-[2px] sm:h-[220px]"
        style={{
          animationDelay: "-3s",
          background:
            "linear-gradient(180deg, transparent 0%, #38ffd6 50%, transparent 100%)",
        }}
      />
      <div
        className="animate-beam-y absolute top-0 right-[15%] h-[140px] w-[2px] sm:h-[220px]"
        style={{
          animationDelay: "-7s",
          background:
            "linear-gradient(180deg, transparent 0%, #ff2e4c 50%, transparent 100%)",
        }}
      />

      {/* 4. Interactive Pixel Starfield + Cursor Grid Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 5. Subtle CRT Horizontal Scanlines + Horizon Sweep */}
      <div className="pixel-scanlines absolute inset-0 opacity-40" />
      <div
        className="animate-scan-sweep absolute inset-x-0 top-0 h-20"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(232, 255, 0, 0.035) 50%, transparent 100%)",
        }}
      />
    </div>
  );
}

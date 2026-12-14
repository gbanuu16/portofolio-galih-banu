"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  tone: "white" | "lime" | "crimson";
}

/**
 * Global layered ambient background for dark surfaces:
 * 1. Drifting multi-tone aurora gradient orbs (lime, crimson, indigo)
 * 2. Architectural 64px grid with kinetic light beams & subtle scan sweep
 * 3. Interactive HTML5 Canvas constellation particles reacting to cursor
 * 4. Subtle cinema film-grain overlay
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

    let width = window.innerWidth;
    let height = window.innerHeight;
    let prevWidth = width;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let connectionDist = width < 768 ? 105 : 145;
    let pointerDist = width < 768 ? 150 : 190;
    let animationId = 0;
    let isVisible = !document.hidden;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const createParticles = (w: number, h: number): Particle[] => {
      const count = w < 640 ? 28 : w < 1024 ? 44 : 62;
      const items: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        const tone: Particle["tone"] =
          roll < 0.2 ? "lime" : roll < 0.32 ? "crimson" : "white";

        items.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          radius: tone === "white" ? Math.random() * 1.3 + 0.7 : Math.random() * 1.6 + 1.0,
          baseAlpha: tone === "white" ? Math.random() * 0.38 + 0.16 : Math.random() * 0.45 + 0.3,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.018 + 0.008,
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
      connectionDist = width < 768 ? 105 : 145;
      pointerDist = width < 768 ? 150 : 190;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Avoid resetting particles when iOS/Android browser address bar toggles height on scroll
      if (widthChanged) {
        prevWidth = nextWidth;
        particles = createParticles(width, height);
      }
    };

    resize();

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      pointer.x = touch.clientX;
      pointer.y = touch.clientY;
      pointer.active = true;
    };

    const onPointerEnd = () => {
      pointer.active = false;
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("touchstart", onTouchMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onPointerEnd, { passive: true });
    window.addEventListener("touchcancel", onPointerEnd, { passive: true });
    document.addEventListener("mouseleave", onPointerEnd);
    document.addEventListener("visibilitychange", onVisibilityChange);

    const getFillStyle = (tone: Particle["tone"], alpha: number) => {
      if (tone === "lime") return `rgba(232, 255, 0, ${alpha})`;
      if (tone === "crimson") return `rgba(255, 46, 46, ${alpha})`;
      return `rgba(255, 255, 255, ${alpha})`;
    };

    const render = () => {
      animationId = window.requestAnimationFrame(render);
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.twinklePhase += p.twinkleSpeed;

        // Subtle cursor attraction / parallax nudge
        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < pointerDist * pointerDist) {
            const dist = Math.sqrt(distSq);
            const pull = (1 - dist / pointerDist) * 0.012;
            p.vx += (dx / dist) * pull;
            p.vy += (dy / dist) * pull;
          }
        }

        // Gentle velocity damping so motion stays silk-smooth
        p.vx *= 0.992;
        p.vy *= 0.992;

        // Maintain minimum ambient drift
        const speed = Math.hypot(p.vx, p.vy);
        if (speed < 0.08) {
          p.vx += (Math.random() - 0.5) * 0.025;
          p.vy += (Math.random() - 0.5) * 0.025;
        } else if (speed > 0.75) {
          p.vx = (p.vx / speed) * 0.75;
          p.vy = (p.vy / speed) * 0.75;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Wrap softly around viewport edges
        if (p.x < -16) p.x = width + 16;
        else if (p.x > width + 16) p.x = -16;
        if (p.y < -16) p.y = height + 16;
        else if (p.y > height + 16) p.y = -16;
      }

      // Draw soft constellation links between nearby particles
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDist) {
            const strength = 1 - dist / connectionDist;
            const hasLime = a.tone === "lime" || b.tone === "lime";
            const hasCrimson = a.tone === "crimson" || b.tone === "crimson";

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.lineWidth = 0.75;

            if (hasLime) {
              ctx.strokeStyle = `rgba(232, 255, 0, ${strength * 0.16})`;
            } else if (hasCrimson) {
              ctx.strokeStyle = `rgba(255, 46, 46, ${strength * 0.14})`;
            } else {
              ctx.strokeStyle = `rgba(255, 255, 255, ${strength * 0.085})`;
            }
            ctx.stroke();
          }
        }

        // Draw magnetic highlight lines from particles near cursor
        if (pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);

          if (pdist < pointerDist) {
            const strength = 1 - pdist / pointerDist;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.lineWidth = 0.85;
            ctx.strokeStyle = `rgba(232, 255, 0, ${strength * 0.24})`;
            ctx.stroke();
          }
        }
      }

      // Draw twinkling particle nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pulse = 0.65 + 0.35 * Math.sin(p.twinklePhase);
        const alpha = Math.min(0.9, p.baseAlpha * pulse);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = getFillStyle(p.tone, alpha);
        ctx.fill();

        if (p.tone !== "white") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = getFillStyle(p.tone, alpha * 0.16);
          ctx.fill();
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
      window.removeEventListener("touchend", onPointerEnd);
      window.removeEventListener("touchcancel", onPointerEnd);
      document.removeEventListener("mouseleave", onPointerEnd);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden"
    >
      {/* 1. Drifting Ambient Aurora Gradient Orbs (lighter blur on mobile GPUs) */}
      <div
        className="animate-aurora-a absolute -top-[18%] -left-[12%] h-[58vmax] w-[58vmax] rounded-full blur-[72px] sm:blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 255, 0, 0.12) 0%, rgba(232, 255, 0, 0.035) 38%, transparent 70%)",
        }}
      />
      <div
        className="animate-aurora-b absolute -right-[14%] -bottom-[20%] h-[56vmax] w-[56vmax] rounded-full blur-[76px] sm:blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 46, 46, 0.11) 0%, rgba(255, 46, 46, 0.03) 40%, transparent 70%)",
        }}
      />
      <div
        className="animate-aurora-c absolute top-[22%] right-[12%] h-[42vmax] w-[42vmax] rounded-full blur-[80px] sm:blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(110, 145, 255, 0.085) 0%, rgba(110, 145, 255, 0.02) 45%, transparent 72%)",
        }}
      />

      {/* 2. Masked Architectural Micro-Grid */}
      <div
        className="bg-editorial-grid absolute inset-0 opacity-85"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 42%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 42%, #000 35%, transparent 100%)",
        }}
      />

      {/* 3. Kinetic Grid Signal Beams (responsive percentage tracks) */}
      <div
        className="animate-beam-x absolute top-[24%] left-0 h-px w-[160px] sm:w-[280px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(232, 255, 0, 0.7) 50%, transparent 100%)",
          boxShadow: "0 0 12px rgba(232, 255, 0, 0.35)",
        }}
      />
      <div
        className="animate-beam-x-reverse absolute top-[74%] left-0 h-px w-[150px] sm:w-[240px]"
        style={{
          animationDelay: "-5s",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255, 46, 46, 0.65) 50%, transparent 100%)",
          boxShadow: "0 0 12px rgba(255, 46, 46, 0.32)",
        }}
      />
      <div
        className="animate-beam-y absolute top-0 left-[18%] h-[160px] w-px sm:h-[240px]"
        style={{
          animationDelay: "-2.5s",
          background:
            "linear-gradient(180deg, transparent 0%, rgba(232, 255, 0, 0.55) 50%, transparent 100%)",
          boxShadow: "0 0 10px rgba(232, 255, 0, 0.3)",
        }}
      />
      <div
        className="animate-beam-y absolute top-0 right-[18%] h-[150px] w-px sm:h-[220px]"
        style={{
          animationDelay: "-8.2s",
          background:
            "linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.45) 50%, transparent 100%)",
        }}
      />

      {/* 4. Subtle Soft Horizon Scan Sweep */}
      <div
        className="animate-scan-sweep absolute inset-x-0 top-0 h-28"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(232, 255, 0, 0.03) 50%, transparent 100%)",
        }}
      />

      {/* 5. Interactive Particle Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 6. Subtle Animated Cinema Film Grain */}
      <div
        className="animate-grain absolute -inset-4 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "160px 160px",
        }}
      />
    </div>
  );
}

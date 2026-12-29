import type { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
  variant?: "card" | "banner";
}

/**
 * Art-directed, bespoke UI / motion / system thumbnail mockups tailored to each
 * real project in Galih Banu's portfolio. Replaces generic gradient placeholders
 * and cluttered raw canvases with crisp, high-contrast studio presentation boards.
 */
export function ProjectVisual({
  project,
  variant = "card",
}: ProjectVisualProps) {
  const isBanner = variant === "banner";

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden select-none"
      style={{
        backgroundImage: `radial-gradient(circle at 78% 18%, ${project.visual.from}, ${project.visual.via} 52%, ${project.visual.to} 100%)`,
      }}
    >
      {/* Subtle architectural micro-grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: isBanner ? "44px 44px" : "32px 32px",
        }}
      />

      {/* Project-specific studio mockup composition */}
      <div
        className={`relative z-10 flex h-full w-full items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
          isBanner ? "p-6 sm:p-12" : "p-4 sm:p-6"
        }`}
      >
        {renderScene(project.slug, isBanner)}
      </div>

      {/* Subtle corner technical label */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-3 hidden font-mono text-[9px] tracking-[0.22em] text-white/30 uppercase sm:inline-block"
      >
        {project.visual.label}
      </span>
    </div>
  );
}

function renderScene(slug: string, isBanner: boolean) {
  switch (slug) {
    case "sahabat-anak-indonesia":
      return <SahabatAnakScene isBanner={isBanner} />;
    case "ai-video-production-pipeline":
      return <AiPipelineScene isBanner={isBanner} />;
    case "khannedy-capcut-editorial":
      return <KhannedyCapCutScene isBanner={isBanner} />;
    case "pzn-algorithm-motion-reels":
      return <AlgorithmVoxelScene isBanner={isBanner} />;
    case "web-portal-admin-cms-uiux":
      return <FigmaPortalCmsScene isBanner={isBanner} />;
    case "sneakers-area-ecommerce":
      return <SneakersBrandScene isBanner={isBanner} />;
    case "web-streaming-platform":
      return <StreamingPlatformScene isBanner={isBanner} />;
    case "web-unsub-redesign":
      return <UnsubRedesignScene isBanner={isBanner} />;
    case "web-smk-bina-taruna":
      return <SmkSystemScene isBanner={isBanner} />;
    default:
      return <FigmaPortalCmsScene isBanner={isBanner} />;
  }
}

/* 1. Sahabat Anak Indonesia — Nonprofit Donation & Admin Portal */
function SahabatAnakScene({ isBanner }: { isBanner: boolean }) {
  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[440px]"}`}
    >
      {/* Main browser window */}
      <div className="overflow-hidden rounded-xl border border-emerald-300/20 bg-[#071511]/95 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-full bg-white/[0.05] px-2.5 py-0.5 font-mono text-[9px] text-white/50">
            sahabatanak.org · Svelte 5 + Bun
          </span>
          <span className="font-mono text-[9px] text-emerald-300/80">JWT</span>
        </div>

        <div className="grid grid-cols-12 gap-3 p-3.5 sm:p-4">
          {/* Left nonprofit hero + donation progress */}
          <div className="col-span-7 space-y-2.5 text-left">
            <span className="inline-block rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[8px] font-semibold tracking-wider text-emerald-300 uppercase">
              Yayasan Nirlaba
            </span>
            <p className="font-[family-name:var(--font-big-shoulders)] text-2xl leading-[0.9] font-extrabold tracking-wide text-white uppercase sm:text-3xl">
              Sahabat Anak Indonesia
            </p>
            <div className="space-y-1.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="text-white/55">Donasi Terverifikasi</span>
                <span className="font-semibold text-[var(--color-accent-lime)]">
                  84%
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-emerald-400 to-[var(--color-accent-lime)]" />
              </div>
              <div className="flex items-center justify-between pt-0.5 font-mono text-[8px] text-white/40">
                <span>Program · Relawan · Laporan</span>
                <span className="text-emerald-300">✓ Magic-Byte</span>
              </div>
            </div>
          </div>

          {/* Right admin stats card */}
          <div className="col-span-5 flex flex-col justify-between gap-2 rounded-lg border border-white/10 bg-black/45 p-2.5 text-left">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] tracking-wider text-white/45 uppercase">
                Admin CRUD
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="space-y-1.5">
              {[
                { label: "REST API", val: "Swagger" },
                { label: "Schema", val: "Drizzle" },
                { label: "Auth", val: "JWT + Zod" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded bg-white/[0.04] px-2 py-1 font-mono text-[8px]"
                >
                  <span className="text-white/50">{row.label}</span>
                  <span className="text-white/90">{row.val}</span>
                </div>
              ))}
            </div>
            <div className="rounded bg-emerald-400/20 px-2 py-1 text-center font-mono text-[8px] font-semibold text-emerald-300">
              CI/CD · GH Actions
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. AI Video Production Pipeline — Full AI FFrames (Rust) + Custom Skills */
function AiPipelineScene({ isBanner }: { isBanner: boolean }) {
  const waveHeights = [28, 56, 40, 82, 65, 92, 48, 70, 35, 86, 62, 44, 76, 52, 90, 38, 66, 46];

  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[440px]"}`}
    >
      <div className="overflow-hidden rounded-xl border border-rose-400/25 bg-[#0d090d]/95 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
        {/* Top NLE bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[9px]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)] shadow-[0_0_8px_#ff2e2e]" />
            <span className="text-white/85">FFRAMES (RUST) // CUSTOM SKILLS</span>
          </div>
          <span className="rounded bg-[var(--color-accent-lime)]/15 px-2 py-0.5 font-semibold text-[var(--color-accent-lime)]">
            100% FULL AI
          </span>
        </div>

        {/* Pipeline stages + timeline tracks */}
        <div className="relative space-y-2.5 p-3.5 sm:p-4">
          {/* Glowing vertical playhead */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-[58%] z-20 w-[1.5px] bg-[var(--color-accent-lime)] shadow-[0_0_10px_#e8ff00]"
          >
            <span className="absolute -top-1 -left-[4px] h-2.5 w-2.5 rotate-45 bg-[var(--color-accent-lime)]" />
          </div>

          {/* Track 1: Custom Claude Skill */}
          <div className="grid grid-cols-12 items-center gap-2">
            <span className="col-span-3 text-left font-mono text-[8px] text-white/45 uppercase">
              V1 · Skill
            </span>
            <div className="col-span-9 flex gap-1.5">
              <div className="h-6 w-[44%] rounded border border-rose-400/40 bg-rose-500/25 px-2 leading-6 font-mono text-[8px] text-rose-200">
                Custom Skill
              </div>
              <div className="h-6 w-[56%] rounded border border-white/15 bg-white/10 px-2 leading-6 font-mono text-[8px] text-white/75">
                @ai-zaman-now · 11 Eps
              </div>
            </div>
          </div>

          {/* Track 2: Rust FFrames + Skia SVG Motion */}
          <div className="grid grid-cols-12 items-center gap-2">
            <span className="col-span-3 text-left font-mono text-[8px] text-white/45 uppercase">
              FX · Rust
            </span>
            <div className="col-span-9 flex gap-1.5 pl-[10%]">
              <div className="h-6 w-[52%] rounded border border-[var(--color-accent-lime)]/45 bg-[var(--color-accent-lime)]/20 px-2 leading-6 font-mono text-[8px] text-[var(--color-accent-lime)]">
                fframes · svgr!
              </div>
              <div className="h-6 w-[38%] rounded border border-sky-400/40 bg-sky-500/20 px-2 leading-6 font-mono text-[8px] text-sky-200">
                Vox Collage
              </div>
            </div>
          </div>

          {/* Track 3: Pipeline Flow */}
          <div className="grid grid-cols-12 items-center gap-2">
            <span className="col-span-3 text-left font-mono text-[8px] text-white/45 uppercase">
              CLI · Flow
            </span>
            <div className="col-span-9 flex gap-1">
              {["SKILL", "→", "RUST", "→", "FFRAMES", "→", "1080p"].map(
                (word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className={`rounded px-1.5 py-0.5 font-mono text-[8px] ${
                      idx === 4
                        ? "bg-[var(--color-accent-lime)] font-bold text-black"
                        : "bg-white/[0.06] text-white/70"
                    }`}
                  >
                    {word}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Track 4: Audio Ducking & SFX */}
          <div className="grid grid-cols-12 items-center gap-2 pt-0.5">
            <span className="col-span-3 text-left font-mono text-[8px] text-white/45 uppercase">
              A1 · Mix
            </span>
            <div className="col-span-9 flex h-7 items-end gap-[3px] rounded border border-white/10 bg-black/50 px-2 py-1">
              {waveHeights.map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`w-full rounded-full ${
                    i < 11
                      ? "bg-[var(--color-accent-lime)]/80"
                      : "bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2B. Khannedy Editorial — 100% Manual CapCut Timeline (Zero AI) */
function KhannedyCapCutScene({ isBanner }: { isBanner: boolean }) {
  const waveHeights = [34, 62, 48, 76, 88, 52, 64, 90, 44, 72, 58, 84, 46, 68, 54, 78, 40, 60];

  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[440px]"}`}
    >
      <div className="overflow-hidden rounded-xl border border-cyan-400/25 bg-[#070d14]/95 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
        {/* Top CapCut editorial bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[9px]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_8px_#38ffd6]" />
            <span className="text-white/85">@KHANNEDY // CAPCUT</span>
          </div>
          <span className="rounded bg-[var(--color-accent-cyan)]/15 px-2 py-0.5 font-semibold text-[var(--color-accent-cyan)]">
            0% AI · MANUAL
          </span>
        </div>

        {/* Manual NLE tracks */}
        <div className="relative space-y-2.5 p-3.5 sm:p-4">
          {/* Playhead */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-[42%] z-20 w-[1.5px] bg-[var(--color-accent-cyan)] shadow-[0_0_10px_#38ffd6]"
          >
            <span className="absolute -top-1 -left-[4px] h-2.5 w-2.5 rotate-45 bg-[var(--color-accent-cyan)]" />
          </div>

          {/* Track 1: Main Cut */}
          <div className="grid grid-cols-12 items-center gap-2">
            <span className="col-span-3 text-left font-mono text-[8px] text-white/45 uppercase">
              V1 · Cut
            </span>
            <div className="col-span-9 flex gap-1.5">
              <div className="h-6 w-[46%] rounded border border-cyan-400/40 bg-cyan-500/20 px-2 leading-6 font-mono text-[8px] text-cyan-200">
                Manual Jump Cuts
              </div>
              <div className="h-6 w-[54%] rounded border border-white/15 bg-white/10 px-2 leading-6 font-mono text-[8px] text-white/75">
                5 Long-Form Eps
              </div>
            </div>
          </div>

          {/* Track 2: Keyframe & Typography */}
          <div className="grid grid-cols-12 items-center gap-2">
            <span className="col-span-3 text-left font-mono text-[8px] text-white/45 uppercase">
              T1 · Type
            </span>
            <div className="col-span-9 flex gap-1.5 pl-[8%]">
              <div className="h-6 w-[48%] rounded border border-[var(--color-accent-lime)]/45 bg-[var(--color-accent-lime)]/18 px-2 leading-6 font-mono text-[8px] text-[var(--color-accent-lime)]">
                Hand Keyframes
              </div>
              <div className="h-6 w-[42%] rounded border border-white/15 bg-white/[0.07] px-2 leading-6 font-mono text-[8px] text-white/80">
                B-Roll + Callouts
              </div>
            </div>
          </div>

          {/* Track 3: Craft Badges */}
          <div className="grid grid-cols-12 items-center gap-2">
            <span className="col-span-3 text-left font-mono text-[8px] text-white/45 uppercase">
              FX · Craft
            </span>
            <div className="col-span-9 flex flex-wrap gap-1">
              {["CAPCUT", "NO AI", "PACING", "SFX", "GRADE"].map((word, idx) => (
                <span
                  key={word}
                  className={`rounded px-1.5 py-0.5 font-mono text-[8px] ${
                    idx === 1
                      ? "bg-[var(--color-accent-cyan)] font-bold text-black"
                      : "bg-white/[0.06] text-white/75"
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
          </div>

          {/* Track 4: Manual Audio & SFX */}
          <div className="grid grid-cols-12 items-center gap-2 pt-0.5">
            <span className="col-span-3 text-left font-mono text-[8px] text-white/45 uppercase">
              A1 · SFX
            </span>
            <div className="col-span-9 flex h-7 items-end gap-[3px] rounded border border-white/10 bg-black/50 px-2 py-1">
              {waveHeights.map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`w-full rounded-full ${
                    i < 8
                      ? "bg-[var(--color-accent-cyan)]/80"
                      : "bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. Algorithm & 3D Voxel Motion — B+Tree / Binary Search + Isometric Cube */
function AlgorithmVoxelScene({ isBanner }: { isBanner: boolean }) {
  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[440px]"}`}
    >
      <div className="overflow-hidden rounded-xl border border-[var(--color-accent-lime)]/25 bg-[#0c0e06]/95 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
        <div className="mb-3 flex items-center justify-between font-mono text-[9px]">
          <span className="text-[var(--color-accent-lime)]">
            BINARY SEARCH · B+TREE · HEAP
          </span>
          <span className="rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 text-white/70">
            three.js · 60fps
          </span>
        </div>

        <div className="grid grid-cols-12 items-center gap-3">
          {/* Left: Algorithm tree & sorted array visualization */}
          <div className="col-span-8 space-y-3">
            {/* B+Tree root node */}
            <div className="flex justify-center">
              <div className="inline-flex divide-x divide-white/15 rounded-lg border border-[var(--color-accent-lime)]/60 bg-[var(--color-accent-lime)]/15 font-mono text-[10px] font-bold text-[var(--color-accent-lime)] shadow-[0_0_18px_rgba(232,255,0,0.18)]">
                <span className="px-2.5 py-1">16</span>
                <span className="px-2.5 py-1">32</span>
              </div>
            </div>

            {/* Connector lines */}
            <div className="mx-auto flex w-3/4 justify-between px-4">
              <span className="h-3 w-px -rotate-25 bg-white/25" />
              <span className="h-3 w-px bg-[var(--color-accent-lime)]/70" />
              <span className="h-3 w-px rotate-25 bg-white/25" />
            </div>

            {/* Leaf array bars */}
            <div className="grid grid-cols-6 gap-1.5 font-mono text-[9px]">
              {[4, 11, 16, 24, 32, 48].map((n) => {
                const active = n === 24;
                return (
                  <div
                    key={n}
                    className={`rounded-md border py-1.5 text-center ${
                      active
                        ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-bold text-black shadow-[0_0_14px_rgba(232,255,0,0.35)]"
                        : "border-white/12 bg-white/[0.04] text-white/65"
                    }`}
                  >
                    {n}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Voxel isometric cube badge */}
          <div className="col-span-4 flex flex-col items-center justify-center rounded-xl border border-white/10 bg-black/50 p-3">
            <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none">
              <polygon
                points="40,10 68,26 40,42 12,26"
                fill="rgba(232,255,0,0.85)"
              />
              <polygon
                points="12,26 40,42 40,70 12,54"
                fill="rgba(232,255,0,0.35)"
              />
              <polygon
                points="68,26 40,42 40,70 68,54"
                fill="rgba(255,46,46,0.55)"
              />
              <path
                d="M40 10 L68 26 L68 54 L40 70 L12 54 L12 26 Z M40 42 L40 70 M12 26 L40 42 L68 26"
                stroke="#ffffff"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </svg>
            <span className="mt-1 font-mono text-[8px] tracking-widest text-white/60 uppercase">
              3D Voxel
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. Web Portal & Admin CMS UI/UX (2024 Figma) — Clean Layered Studio Mockup */
function FigmaPortalCmsScene({ isBanner }: { isBanner: boolean }) {
  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[445px]"}`}
    >
      <div className="relative grid grid-cols-12 items-end gap-2.5">
        {/* Left: Public Portal Browser Frame (Yellow + Green signature from Figma) */}
        <div className="col-span-7 overflow-hidden rounded-xl border border-yellow-300/35 bg-[#12120e] shadow-[0_22px_55px_rgba(0,0,0,0.75)]">
          {/* Yellow Institutional Header */}
          <div className="flex items-center justify-between bg-[#facc15] px-3 py-2 text-black">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-700" />
              <span className="font-mono text-[8px] font-bold tracking-wider uppercase">
                Portal Publik
              </span>
            </div>
            <div className="flex gap-1.5 font-mono text-[7px] font-semibold opacity-75">
              <span>Profil</span>
              <span>Berita</span>
              <span>Kontak</span>
            </div>
          </div>

          {/* Portal body */}
          <div className="space-y-2 bg-white p-2.5 text-left text-neutral-900">
            {/* Hero preview */}
            <div className="rounded-lg bg-gradient-to-r from-neutral-900 via-neutral-800 to-emerald-950 p-2.5 text-white">
              <span className="inline-block rounded bg-[#facc15] px-1.5 py-0.5 font-mono text-[7px] font-bold text-black uppercase">
                Visi &amp; Misi · 2024
              </span>
              <p className="mt-1 text-[10px] leading-tight font-bold">
                Portal Informasi &amp; Layanan Publik
              </p>
            </div>

            {/* Mini Org Structure & News grid */}
            <div className="grid grid-cols-3 gap-1.5">
              <div className="rounded border border-neutral-200 bg-neutral-50 p-1.5">
                <div className="mx-auto mb-1 h-1.5 w-6 rounded bg-emerald-600" />
                <div className="flex justify-center gap-1">
                  <span className="h-1.5 w-3 rounded bg-emerald-500/70" />
                  <span className="h-1.5 w-3 rounded bg-emerald-500/70" />
                </div>
                <p className="mt-1 text-center font-mono text-[6px] font-semibold text-neutral-600">
                  Struktur
                </p>
              </div>
              <div className="rounded border border-neutral-200 bg-yellow-50 p-1.5">
                <div className="h-3 rounded bg-[#facc15]/80" />
                <p className="mt-1 font-mono text-[6px] font-semibold text-neutral-700">
                  Berita
                </p>
              </div>
              <div className="rounded border border-neutral-200 bg-neutral-50 p-1.5">
                <div className="h-3 rounded bg-emerald-600/20" />
                <p className="mt-1 font-mono text-[6px] font-semibold text-neutral-700">
                  Dokumen
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Admin CMS Dashboard Frame */}
        <div className="col-span-5 overflow-hidden rounded-xl border border-white/20 bg-[#141517] shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-2.5 py-1.5">
            <span className="font-mono text-[8px] font-semibold text-[#facc15]">
              ADMIN CMS
            </span>
            <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 font-mono text-[7px] text-emerald-300">
              9 Views
            </span>
          </div>

          <div className="space-y-1.5 p-2.5 text-left">
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded bg-white/[0.05] p-1.5">
                <p className="font-mono text-[7px] text-white/45">Screens</p>
                <p className="font-mono text-xs font-bold text-white">20+</p>
              </div>
              <div className="rounded bg-[#facc15]/15 p-1.5">
                <p className="font-mono text-[7px] text-[#facc15]/80">Figma</p>
                <p className="font-mono text-xs font-bold text-[#facc15]">
                  2024
                </p>
              </div>
            </div>

            {["Kelola Berita", "Struktur Org", "Pengumuman"].map((row, idx) => (
              <div
                key={row}
                className="flex items-center justify-between rounded bg-white/[0.04] px-2 py-1 font-mono text-[7px]"
              >
                <span className="text-white/75">{row}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === 0 ? "bg-[#facc15]" : "bg-emerald-400"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Floating Figma selection cursor tag */}
        <div className="pointer-events-none absolute -top-3 right-3 flex items-center gap-1.5 rounded-full border border-[#facc15]/40 bg-black/80 px-2.5 py-1 font-mono text-[8px] font-semibold text-[#facc15] shadow-lg backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#facc15]" />
          <span>Figma Interactive Canvas</span>
        </div>
      </div>
    </div>
  );
}

/* 5. Sneakers Area & Brand Visuals */
function SneakersBrandScene({ isBanner }: { isBanner: boolean }) {
  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[430px]"}`}
    >
      <div className="grid grid-cols-12 gap-2.5">
        <div className="col-span-7 overflow-hidden rounded-xl border border-sky-300/20 bg-[#071320]/95 p-3.5 text-left shadow-2xl">
          <div className="flex items-center justify-between font-mono text-[8px] text-sky-300/80 uppercase">
            <span>Sneakers Area</span>
            <span>E-Commerce UI</span>
          </div>
          <p className="mt-2 font-[family-name:var(--font-big-shoulders)] text-3xl leading-[0.88] font-black text-white uppercase">
            Air Drop 04
          </p>
          <div className="mt-3 flex gap-1.5 font-mono text-[8px]">
            {["40", "41", "42", "43"].map((sz) => (
              <span
                key={sz}
                className={`rounded border px-2 py-0.5 ${
                  sz === "42"
                    ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-bold text-black"
                    : "border-white/15 text-white/60"
                }`}
              >
                {sz}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/15 bg-black/75 p-3 text-left shadow-2xl">
          <span className="font-mono text-[8px] tracking-wider text-white/45 uppercase">
            Apparel &amp; Ads
          </span>
          <div>
            <p className="font-[family-name:var(--font-big-shoulders)] text-2xl leading-none font-extrabold text-[var(--color-accent-lime)] uppercase">
              Glamstitch
            </p>
            <p className="mt-1 font-mono text-[8px] text-white/55">
              Custom Tee · Posters · Dighouse
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. Web Streaming Platform */
function StreamingPlatformScene({ isBanner }: { isBanner: boolean }) {
  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[430px]"}`}
    >
      <div className="overflow-hidden rounded-xl border border-indigo-300/20 bg-[#0d0a1a]/95 p-3.5 shadow-2xl">
        <div className="flex items-center justify-between rounded-lg bg-gradient-to-r from-indigo-600/35 via-fuchsia-500/20 to-black/60 p-3 text-left">
          <div>
            <span className="font-mono text-[8px] text-indigo-300 uppercase">
              CodeIgniter 4 · MVC
            </span>
            <p className="mt-0.5 font-[family-name:var(--font-big-shoulders)] text-2xl font-extrabold text-white uppercase">
              Stream Hub
            </p>
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-black">
            ▶
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {["Featured", "Trending", "Watchlist"].map((item, idx) => (
            <div
              key={item}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-2 text-left"
            >
              <div
                className={`mb-1.5 h-8 rounded ${
                  idx === 0
                    ? "bg-indigo-400/25"
                    : idx === 1
                      ? "bg-rose-400/25"
                      : "bg-white/10"
                }`}
              />
              <span className="font-mono text-[8px] text-white/65">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 7. Web UNSUB Redesign */
function UnsubRedesignScene({ isBanner }: { isBanner: boolean }) {
  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[430px]"}`}
    >
      <div className="overflow-hidden rounded-xl border border-amber-400/25 bg-[#160f07]/95 p-4 text-left shadow-2xl">
        <div className="flex items-center justify-between font-mono text-[8px] text-amber-300 uppercase">
          <span>Universitas Subang · Redesign</span>
          <span>Design Thinking</span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3">
          <div>
            <p className="font-mono text-[8px] text-white/50 uppercase">
              New Feature
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Tes Kepribadian Jurusan
            </p>
            <p className="mt-0.5 font-mono text-[9px] text-[var(--color-accent-lime)]">
              Match → S1 Sistem Informasi
            </p>
          </div>
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[var(--color-accent-lime)] font-mono text-xs font-bold text-[var(--color-accent-lime)]">
            94%
          </div>
        </div>
      </div>
    </div>
  );
}

/* 8. Web SMK Bina Taruna */
function SmkSystemScene({ isBanner }: { isBanner: boolean }) {
  return (
    <div
      className={`relative w-full ${isBanner ? "max-w-2xl" : "max-w-[430px]"}`}
    >
      <div className="overflow-hidden rounded-xl border border-cyan-300/20 bg-[#09121a]/95 p-4 text-left shadow-2xl">
        <div className="flex items-center justify-between font-mono text-[8px] text-cyan-300 uppercase">
          <span>SMK Bina Taruna · SIAKAD</span>
          <span>Figma UI/UX</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { label: "Siswa", val: "640+" },
            { label: "Kelas", val: "24" },
            { label: "Nilai", val: "Live" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
            >
              <p className="font-mono text-[8px] text-white/45 uppercase">
                {stat.label}
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-white">
                {stat.val}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

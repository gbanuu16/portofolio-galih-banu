import { MotionReveal } from "@/components/MotionReveal";
import {
  PixelDitherDivider,
  PixelIcon,
} from "@/components/pixel/PixelSprites";

interface HighlightItem {
  code: string;
  icon: "ai" | "3d" | "code" | "edu" | "ux" | "design";
  badge: string;
  title: string;
  org: string;
  summary: string;
}

const highlightsRow1: HighlightItem[] = [
  {
    code: "AI",
    icon: "ai",
    badge: "Full-AI Rust Pipeline",
    title: "FFrames (Rust) + Custom Skills",
    org: "@ai-zaman-now · 11 Published Videos",
    summary:
      "Built custom Claude Code skills and FFrames (Rust) video pipelines powering 100% Full-AI Vox-style explainers on @ai-zaman-now from script & raw clips to 1080p60 render.",
  },
  {
    code: "3D",
    icon: "3d",
    badge: "Manual & 3D Craft",
    title: "@khannedy CapCut & 3D Motion",
    org: "@khannedy (No AI) · @gbanu16 · PZN",
    summary:
      "Edited all long-form videos on @khannedy 100% manually in CapCut without AI, alongside Binary Search/B+Tree algorithm explainers and lip-synced 3D voxel shorts in three.js.",
  },
  {
    code: "FS",
    icon: "code",
    badge: "Full-Stack Thesis",
    title: "Sahabat Anak Indonesia",
    org: "SvelteKit 5 · Bun/Elysia · MySQL · Drizzle",
    summary:
      "Shipped a complete nonprofit web platform with online donations, magic-byte file upload security, JWT admin CRUD, Swagger docs, and GitHub Actions CI/CD.",
  },
];

const highlightsRow2: HighlightItem[] = [
  {
    code: "S1",
    icon: "edu",
    badge: "Education & Leadership",
    title: "S1 Sistem Informasi · IPK 3.47",
    org: "Universitas Subang · Graduated May 2026",
    summary:
      "Bachelor's degree in Information Systems following SMK Rekayasa Perangkat Lunak, plus leadership experience as Ketua Kelompok KKNM (Jul — Aug 2025).",
  },
  {
    code: "UX",
    icon: "ux",
    badge: "Certification · 2024",
    title: "UI/UX Designer Certified",
    org: "Alison · March 2024",
    summary:
      "Applied Design Thinking & Figma prototyping across 20+ screen institutional web portals, e-commerce (Sneakers Area), Web UNSUB redesign, and school systems.",
  },
  {
    code: "GD",
    icon: "design",
    badge: "Certification & Brand",
    title: "Graphic Design & Cross-Unit Ops",
    org: "PT. Dighouse Nusantara (2025) & Glamstitch",
    summary:
      "Certified MBKM Graphic Design intern delivering digital marketing campaigns, plus end-to-end social content, AI Flow apparel catalogs, custom T-shirt designs, and posters at Glamstitch Konveksi.",
  },
];

function HighlightCard({ item }: { item: HighlightItem }) {
  return (
    <article className="pixel-panel flex w-[280px] shrink-0 flex-col justify-between p-4 transition-colors hover:border-[var(--color-accent-lime)] sm:w-[368px] sm:p-6 md:w-[410px]">
      <div>
        {/* Top row: pixel sprite box + achievement badge */}
        <div className="mb-4 flex items-center justify-between gap-3 border-b-2 border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[var(--color-accent-lime)]/60 bg-[#07070b]">
              <PixelIcon kind={item.icon} size={22} />
            </div>
            <span className="font-pixel text-[11px] font-bold text-[var(--color-accent-lime)]">
              [{item.code}]
            </span>
          </div>
          <span className="font-pixel truncate border border-white/15 bg-[#07070b] px-2.5 py-1 text-[9px] tracking-wider text-[var(--color-accent-cyan)] uppercase">
            {item.badge}
          </span>
        </div>

        <h3 className="font-[family-name:var(--font-big-shoulders)] text-xl font-bold tracking-tight text-white uppercase sm:text-2xl">
          {item.title}
        </h3>
        <p className="mt-1 font-mono text-[10px] tracking-wider text-white/45 uppercase">
          {item.org}
        </p>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-white/75">
        {item.summary}
      </p>
    </article>
  );
}

export function HomeReviews() {
  return (
    <section className="relative overflow-hidden bg-[#07070b]/90 text-white">
      <PixelDitherDivider accent="#e8ff00" />

      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 md:px-8 md:pt-28 lg:px-12">
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <p className="font-pixel mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] text-[var(--color-accent-lime)] uppercase">
                <PixelIcon kind="trophy" size={14} />
                <span>ACHIEVEMENTS UNLOCKED</span>
              </p>
              <h2
                style={{ letterSpacing: "var(--tracking-heading)" }}
                className="pixel-text-shadow-sm font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-bold text-white uppercase sm:text-6xl md:text-7xl"
              >
                Impact &amp; credentials
                <span className="text-[var(--color-accent)]">.</span>
              </h2>
            </div>
            <p className="font-pixel text-[10px] tracking-[0.2em] text-white/45 uppercase">
              VERIFIED TRACK RECORD · 2024 — 2026
            </p>
          </div>
        </MotionReveal>
      </div>

      {/* Dual-direction infinite Dark Pixel achievement marquee */}
      <div className="relative space-y-5 pb-16 sm:pb-24 md:pb-28">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#07070b] to-transparent sm:w-20 md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#07070b] to-transparent sm:w-20 md:w-28" />

        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-5">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 gap-5">
                {highlightsRow1.map((item) => (
                  <HighlightCard key={`${dup}-${item.title}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee-reverse flex w-max gap-5">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 gap-5">
                {highlightsRow2.map((item) => (
                  <HighlightCard key={`${dup}-${item.title}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

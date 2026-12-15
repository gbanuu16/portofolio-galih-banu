import { MotionReveal } from "@/components/MotionReveal";

interface HighlightItem {
  code: string;
  badge: string;
  title: string;
  org: string;
  summary: string;
}

const highlightsRow1: HighlightItem[] = [
  {
    code: "AI",
    badge: "Production Pipeline",
    title: "Script → 1080p Automation",
    org: "Programmer Zaman Now · Full-time",
    summary:
      "Built custom Claude Code skills, Remotion, HyperFrames, Python, FFmpeg, Whisper & ElevenLabs pipelines automating talking-head edits from transcription to final render.",
  },
  {
    code: "3D",
    badge: "Motion & WebGL",
    title: "Algorithms & 3D Voxel Shorts",
    org: "Programmer Zaman Now · YT / Reels / TikTok",
    summary:
      "Edited Binary Search, B+Tree & Heap algorithm explainers alongside lip-synced 3D cartoon and 3D voxel short-form animations built in three.js.",
  },
  {
    code: "FS",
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
    badge: "Education & Leadership",
    title: "S1 Sistem Informasi · IPK 3.47",
    org: "Universitas Subang · Graduated May 2026",
    summary:
      "Bachelor's degree in Information Systems following SMK Rekayasa Perangkat Lunak, plus leadership experience as Ketua Kelompok KKNM (Jul — Aug 2025).",
  },
  {
    code: "UX",
    badge: "Certification · 2024",
    title: "UI/UX Designer Certified",
    org: "Alison · March 2024",
    summary:
      "Applied Design Thinking & Figma prototyping across 20+ screen institutional web portals, e-commerce (Sneakers Area), Web UNSUB redesign, and school systems.",
  },
  {
    code: "GD",
    badge: "Certification & Brand",
    title: "Graphic Design & Cross-Unit Ops",
    org: "PT. Dighouse Nusantara (2025) & Glamstitch",
    summary:
      "Certified MBKM Graphic Design intern delivering digital marketing campaigns, plus end-to-end social content, AI Flow apparel catalogs, custom T-shirt designs, and posters at Glamstitch Konveksi.",
  },
];

function HighlightCard({ item }: { item: HighlightItem }) {
  return (
    <article className="flex w-[272px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b]/95 p-4 transition-colors hover:border-[var(--color-accent-lime)]/35 sm:w-[360px] sm:p-6 md:w-[400px]">
      <div>
        {/* Top row: code circle + clean badge pill */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] font-mono text-xs font-bold text-[var(--color-accent-lime)]">
            {item.code}
          </div>
          <span className="truncate rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-wider text-white/60 uppercase">
            {item.badge}
          </span>
        </div>

        {/* Title & org cleanly stacked with zero horizontal crowding */}
        <h3 className="text-base font-semibold tracking-tight text-white">
          {item.title}
        </h3>
        <p className="mt-1 font-mono text-[10px] tracking-wider text-white/45 uppercase">
          {item.org}
        </p>
      </div>

      <p className="mt-4 text-sm leading-relaxed font-light text-white/75">
        {item.summary}
      </p>
    </article>
  );
}

export function HomeReviews() {
  return (
    <section className="relative overflow-hidden bg-black/50 py-16 text-white sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end">
            <h2
              style={{ letterSpacing: "var(--tracking-heading)" }}
              className="font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-extrabold text-white uppercase sm:text-7xl md:text-8xl"
            >
              Impact &amp; credentials
              <span className="text-[var(--color-accent)]">.</span>
            </h2>
            <p className="font-mono text-xs tracking-[0.25em] text-white/45 uppercase">
              Verified Track Record · 2024 — 2026
            </p>
          </div>
        </MotionReveal>
      </div>

      {/* Dual-direction smooth infinite highlights & credentials marquee */}
      <div className="relative space-y-5">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-black to-transparent sm:w-20 md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-black to-transparent sm:w-20 md:w-28" />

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

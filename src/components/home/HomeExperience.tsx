import Image from "next/image";
import { MotionReveal } from "@/components/MotionReveal";
import {
  PixelDitherDivider,
  PixelSparkle,
  PixelWindowBar,
} from "@/components/pixel/PixelSprites";

const experiences = [
  {
    index: "01",
    role: "Video Editor, Motion Designer & Graphic Designer",
    company: "Programmer Zaman Now · Full-time",
    period: "Oct 2025 — Present",
    status: "ACTIVE",
  },
  {
    index: "02",
    role: "Video Editor & Graphic Designer (Cross-Unit)",
    company: "Glamstitch Konveksi (PZN Group) · Full-time",
    period: "May 2026 — Present",
    status: "ACTIVE",
  },
  {
    index: "03",
    role: "Graphic Design Intern",
    company: "PT. Dighouse Nusantara · MBKM Remote",
    period: "Feb 2025 — May 2025",
    status: "CLEAR",
  },
  {
    index: "04",
    role: "Customer Service Intern",
    company: "Bank Woori Saudara KC Subang · MBKM",
    period: "Mar 2025 — Jun 2025",
    status: "CLEAR",
  },
  {
    index: "05",
    role: "Computer Technician Intern",
    company: "ELSE Computer",
    period: "2020 — 2021",
    status: "CLEAR",
  },
];

const stackRowA = [
  "SVELTEKIT",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "BUN & ELYSIA",
  "MYSQL",
  "DRIZZLE ORM",
  "CODEIGNITER 4",
  "CLAUDE CODE",
  "PYTHON",
  "GITHUB ACTIONS",
];

const stackRowB = [
  "RUST",
  "FFRAMES",
  "CUSTOM AI SKILLS",
  "REMOTION",
  "THREE.JS",
  "HYPERFRAMES",
  "FFMPEG",
  "ELEVENLABS API",
  "WHISPER",
  "AI FLOW",
  "FIGMA",
  "PHOTOSHOP",
  "ILLUSTRATOR",
  "CAPCUT",
  "OBS STUDIO",
];

export function HomeExperience() {
  return (
    <section className="bg-pixel-checker relative overflow-hidden text-white">
      <PixelDitherDivider accent="#ff2e4c" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20 md:px-8 md:pt-28 lg:px-12">
        <MotionReveal>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
            <div>
              <p className="font-pixel mb-3 text-[11px] tracking-[0.22em] text-[var(--color-accent)] uppercase">
                QUEST LOG // CAREER TIMELINE
              </p>
              <h2
                style={{ letterSpacing: "var(--tracking-heading)" }}
                className="pixel-text-shadow-sm font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-bold text-white uppercase sm:text-6xl md:text-7xl"
              >
                Experience<span className="text-[var(--color-accent)]">.</span>
              </h2>
            </div>
            <p className="font-pixel text-[10px] tracking-[0.2em] text-white/45 uppercase">
              5 MISSIONS LOGGED · 2020 — 2026
            </p>
          </div>
        </MotionReveal>

        {/* Featured Dark Pixel Workstation Showcase Banner */}
        <MotionReveal delay={0.05} className="mb-10">
          <div className="pixel-panel overflow-hidden">
            <PixelWindowBar
              title="STUDIO_WORKSTATION.PNG // CODE × MOTION"
              tag="16-BIT ART"
              accent="cyan"
            />
            <div className="relative aspect-[21/9] w-full overflow-hidden bg-[#07070b] sm:aspect-[24/9]">
              <Image
                src="/images/pixel/studio-workstation.jpg"
                alt="Dark Pixel Studio Workstation — Code & Motion Editing Setup"
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="pixelated object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(7,7,11,0.78) 0%, rgba(7,7,11,0.18) 50%, rgba(7,7,11,0.72) 100%)",
                }}
              />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 sm:inset-x-6 sm:bottom-5">
                <div className="border-2 border-[var(--color-accent-lime)]/60 bg-[#07070b]/90 px-3.5 py-2 shadow-[4px_4px_0_#000]">
                  <p className="font-pixel text-[9px] text-[var(--color-accent-lime)] uppercase">
                    NIGHT SHIFT WORKFLOW
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-white/85 sm:text-sm">
                    Dual-Monitor Code + Video Timeline Automation
                  </p>
                </div>
                <span className="font-pixel hidden border-2 border-white/20 bg-[#07070b]/85 px-3 py-1.5 text-[10px] text-[var(--color-accent-cyan)] uppercase sm:inline-block">
                  DARK_PIXEL_STUDIO
                </span>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Quest Log List */}
        <div className="space-y-3">
          {experiences.map((exp, idx) => (
            <MotionReveal key={exp.index} delay={idx * 0.05}>
              <div className="pixel-panel pixel-panel-hover group grid grid-cols-1 items-center gap-y-2 p-4 sm:grid-cols-12 sm:gap-x-5 sm:px-6 sm:py-5">
                <div className="flex items-center gap-2.5 sm:col-span-2">
                  <span className="font-pixel border border-[var(--color-accent-lime)]/50 bg-[#07070b] px-2 py-1 text-[10px] text-[var(--color-accent-lime)]">
                    {exp.index}
                  </span>
                  <span
                    className={`font-pixel px-2 py-0.5 text-[9px] uppercase ${
                      exp.status === "ACTIVE"
                        ? "bg-[var(--color-accent-lime)] text-black"
                        : "border border-white/15 text-white/45"
                    }`}
                  >
                    {exp.status}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-big-shoulders)] text-xl font-bold tracking-tight text-white uppercase transition-colors group-hover:text-[var(--color-accent-lime)] sm:col-span-5 sm:text-2xl">
                  {exp.role}
                </h3>

                <p className="text-sm text-white/65 sm:col-span-3">
                  {exp.company}
                </p>

                <p className="font-mono text-xs text-[var(--color-accent-cyan)]/85 sm:col-span-2 sm:text-right">
                  {exp.period}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Dual counter-scrolling Dark Pixel Arcade Stack Ticker */}
      <div className="relative z-10 mt-6 space-y-2.5 pb-14 sm:mt-8 sm:space-y-3 sm:pb-20">
        <div className="overflow-hidden border-y-2 border-black bg-[var(--color-accent-lime)] py-3 text-black sm:py-3.5">
          <div className="animate-marquee flex w-max items-center gap-5 sm:gap-7">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-5 sm:gap-7"
              >
                {stackRowA.map((item) => (
                  <div
                    key={`${dup}-${item}`}
                    className="flex items-center gap-5 sm:gap-7"
                  >
                    <span className="font-[family-name:var(--font-big-shoulders)] text-2xl font-bold tracking-wider uppercase sm:text-3xl md:text-4xl">
                      {item}
                    </span>
                    <PixelSparkle color="#07070b" size={14} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden border-y-2 border-white/15 bg-[#141726] py-3 text-white sm:py-3.5">
          <div className="animate-marquee-reverse flex w-max items-center gap-5 sm:gap-7">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-5 sm:gap-7"
              >
                {stackRowB.map((item) => (
                  <div
                    key={`${dup}-${item}`}
                    className="flex items-center gap-5 sm:gap-7"
                  >
                    <span className="font-[family-name:var(--font-big-shoulders)] text-2xl font-bold tracking-wider uppercase sm:text-3xl md:text-4xl">
                      {item}
                    </span>
                    <PixelSparkle color="#ff2e4c" size={14} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

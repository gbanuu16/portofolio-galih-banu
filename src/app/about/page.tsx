import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { TiltedCard } from "@/components/TiltedCard";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} — ${siteConfig.headline}.`,
};

const timeline = [
  {
    period: "Oct 2025 — Present",
    role: "Video Editor, Motion Designer & Graphic Designer",
    org: "Programmer Zaman Now · Full-time",
    summary:
      "Editing all long-form videos on @khannedy 100% manually in CapCut (without AI), while engineering 100% Full-AI video pipelines on @ai-zaman-now powered by FFrames (Rust), custom Claude Code skills, mlx-whisper, three.js, Remotion, and Python.",
  },
  {
    period: "May 2026 — Present",
    role: "Video Editor & Graphic Designer (Cross-Unit)",
    org: "Glamstitch Konveksi — Programmer Zaman Now Group",
    summary:
      "Handling promotional social content end-to-end (concept, script, shooting, editing), producing the Glamstitch apparel product catalog using AI Flow, and designing custom T-shirts, posters, and brand campaign visuals.",
  },
  {
    period: "2022 — May 2026",
    role: "S1 Sistem Informasi (IPK 3.47)",
    org: "Universitas Subang · Ketua Kelompok KKNM (2025)",
    summary:
      "Built the Sahabat Anak Indonesia full-stack foundation platform (SvelteKit, TypeScript, Bun/Elysia, MySQL, Drizzle ORM) for final thesis while completing MBKM internships at PT. Dighouse Nusantara (Graphic Design) and Bank Woori Saudara KC Subang.",
  },
  {
    period: "2019 — 2021",
    role: "Rekayasa Perangkat Lunak & Computer Technician Intern",
    org: "SMKN 1 Cikaum & ELSE Computer",
    summary:
      "Built early software engineering foundations alongside hands-on hardware/software installation, configuration, and troubleshooting.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7">
            <p className="mb-5 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
              About Me
            </p>
            <h1 className="font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
              Engineering Meets
              <br />
              Visual Craft<span className="text-[var(--color-accent)]">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed font-light text-white/65 sm:text-xl">
              I&apos;m {siteConfig.fullName}, a multidisciplinary{" "}
              <span className="text-white">{siteConfig.role}</span> based in{" "}
              {siteConfig.location}. An Information Systems graduate (S1 Sistem
              Informasi) with a vocational Software Engineering background, I
              combine full-stack web engineering (SvelteKit, TypeScript,
              Bun/Elysia, MySQL, CodeIgniter 4), Figma UI/UX, graphic design,
              and AI-native video &amp; 3D motion pipelines at{" "}
              <span className="text-white">Programmer Zaman Now</span>.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {siteConfig.disciplines.map((d) => (
                <span
                  key={d}
                  className="font-pixel border-2 border-white/15 bg-[#0d0f18] px-3 py-1.5 text-[10px] text-[var(--color-accent-cyan)] uppercase shadow-[3px_3px_0_#000]"
                >
                  {d}
                </span>
              ))}
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-5">
            <TiltedCard
              name={siteConfig.name}
              role={siteConfig.role}
              caption="Creative Technologist"
              imageSrc={siteConfig.portrait}
            />
          </MotionReveal>
        </div>

        <MotionReveal delay={0.1}>
          <div className="border-t-2 border-white/12 pt-12">
            <h2 className="font-pixel mb-8 text-[11px] tracking-[0.22em] text-[var(--color-accent-lime)] uppercase">
              QUEST LOG // EXPERIENCE &amp; EDUCATION
            </h2>
            <div className="space-y-4">
              {timeline.map((item) => (
                <div
                  key={item.period}
                  className="pixel-panel pixel-panel-hover grid grid-cols-1 gap-3 p-6 md:grid-cols-12"
                >
                  <div className="font-mono text-xs text-[var(--color-accent-cyan)] md:col-span-3">
                    {item.period}
                  </div>
                  <div className="space-y-2 md:col-span-9">
                    <h3 className="font-[family-name:var(--font-big-shoulders)] text-xl font-bold text-white uppercase">
                      {item.role}
                    </h3>
                    <p className="font-mono text-xs text-white/55">
                      {item.org}
                    </p>
                    <p className="text-sm leading-relaxed text-white/70">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.15}>
          <div className="flex flex-wrap gap-3 border-t-2 border-white/12 pt-10">
            <Link
              href="/projects"
              className="pixel-btn-lime gap-2 px-5 py-3 font-pixel text-[11px] font-bold uppercase"
            >
              <span>See Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/resume"
              className="pixel-btn gap-2 px-5 py-3 font-pixel text-[11px] uppercase"
            >
              <span>View Resume</span>
            </Link>
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn gap-2 px-5 py-3 font-pixel text-[11px] text-[var(--color-accent-lime)] uppercase"
            >
              <span>Open ATS CV</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </MotionReveal>
      </div>
    </main>
  );
}

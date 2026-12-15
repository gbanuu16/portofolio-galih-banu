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
      "Developing code-driven video & 3D motion production pipelines (Claude Code, Remotion, HyperFrames, three.js, Python, ElevenLabs, Whisper), editing algorithm education videos, and producing short-form 3D animated reels.",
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
                  className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-white/75"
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
          <div className="border-t border-white/[0.08] pt-12">
            <h2 className="mb-8 font-mono text-xs tracking-[0.35em] text-white/40 uppercase">
              Experience &amp; Education Journey
            </h2>
            <div className="space-y-6">
              {timeline.map((item) => (
                <div
                  key={item.period}
                  className="grid grid-cols-1 gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 md:grid-cols-12"
                >
                  <div className="font-mono text-xs text-white/45 md:col-span-3">
                    {item.period}
                  </div>
                  <div className="space-y-2 md:col-span-9">
                    <h3 className="text-lg font-medium text-white">
                      {item.role}
                    </h3>
                    <p className="font-mono text-xs text-white/50">
                      {item.org}
                    </p>
                    <p className="text-sm leading-relaxed font-light text-white/65">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.15}>
          <div className="flex flex-wrap gap-4 border-t border-white/[0.08] pt-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black"
            >
              <span>See Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-light text-white/80 hover:border-white/35 hover:text-white"
            >
              <span>View Resume</span>
            </Link>
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-lime)]/40 bg-[var(--color-accent-lime)]/10 px-6 py-3 text-sm font-medium text-[var(--color-accent-lime)] transition-colors hover:bg-[var(--color-accent-lime)] hover:text-black"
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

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
    period: "2025 — Present",
    role: "Independent Creative Technologist",
    org: "Freelance & Studio Collaborations",
    summary:
      "Designing and engineering interactive web apps, kinetic motion graphics, and AI-native video editing systems for creators and brands.",
  },
  {
    period: "2024 — 2025",
    role: "Software Engineer & Visual Designer",
    org: "Digital Product & Creative Projects",
    summary:
      "Built modern React/Next.js frontends while crafting editorial brand identities, social campaign visuals, and motion assets.",
  },
  {
    period: "2023 — 2024",
    role: "Graphic Designer & Motion Editor",
    org: "Content & Visual Production",
    summary:
      "Produced visual identities, short-form motion graphics, and fast-turnaround edited video content.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background px-4 pt-28 pb-24 sm:px-6 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-7">
            <p className="mb-5 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
              About Me
            </p>
            <h1 className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.86] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
              Engineering Meets
              <br />
              Visual Craft<span className="text-[var(--color-accent)]">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed font-light text-white/65 sm:text-xl">
              I&apos;m {siteConfig.name}, a multidisciplinary{" "}
              <span className="text-white">{siteConfig.role}</span> based in{" "}
              {siteConfig.location}. My work combines full-stack software
              engineering, graphic design, kinetic motion graphics, and
              AI-native video workflows into cohesive digital experiences.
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
            />
          </MotionReveal>
        </div>

        <MotionReveal delay={0.1}>
          <div className="border-t border-white/[0.08] pt-12">
            <h2 className="mb-8 font-mono text-xs tracking-[0.35em] text-white/40 uppercase">
              Journey (Sample Timeline)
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
          </div>
        </MotionReveal>
      </div>
    </main>
  );
}

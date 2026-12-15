import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { TiltedCard } from "@/components/TiltedCard";

export function HomeAbout() {
  return (
    <section
      data-theme="light"
      className="relative overflow-hidden bg-white px-4 py-16 text-black sm:px-6 sm:py-24 md:px-8 md:py-32 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="bg-light-editorial pointer-events-none absolute inset-0 opacity-80"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left bio column */}
        <MotionReveal className="space-y-6 lg:col-span-7">
          <p
            style={{ letterSpacing: "var(--tracking-eyebrow)" }}
            className="font-mono text-xs text-black/45 uppercase"
          >
            Creative Technologist
          </p>

          <h2
            style={{
              letterSpacing: "var(--tracking-heading)",
              lineHeight: "0.92",
            }}
            className="font-[family-name:var(--font-big-shoulders)] text-4xl font-extrabold text-black uppercase sm:text-6xl md:text-7xl"
          >
            Engineer. Designer.
            <br />
            Motion Creator<span className="text-[var(--color-accent)]">.</span>
          </h2>

          <div className="max-w-2xl space-y-5 text-base leading-[1.618] font-normal text-black/70 sm:text-lg">
            <p>
              Hey! I&apos;m <strong className="font-semibold text-black">{siteConfig.fullName}</strong>, a
              Web Developer (S1 Sistem Informasi, Universitas Subang · SMK RPL)
              who also works full-time as a Video Editor, Motion Designer, and
              Graphic Designer. I build full-stack web apps with SvelteKit,
              TypeScript, Bun/Elysia, MySQL, and CodeIgniter 4 — designing my
              own UI/UX in Figma before shipping production code.
            </p>
            <p>
              At <strong className="font-semibold text-black">Programmer Zaman Now</strong>, I combine
              web technologies (HTML/CSS, React/Remotion, three.js, HyperFrames)
              and Python with AI-assisted development (Claude Code, Whisper,
              ElevenLabs) to build automated video &amp; 3D motion
              pipelines from script to final render.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2 sm:gap-3">
            <Link
              href="/resume"
              className="group inline-flex items-center gap-2.5 rounded-full bg-black px-5 py-3 text-xs font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:bg-neutral-800 sm:gap-3 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <FileText className="h-4 w-4 text-[var(--color-accent-lime)]" />
              <span>View Resume</span>
            </Link>
            <a
              href={siteConfig.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-black/20 bg-black/[0.04] px-5 py-3 text-xs font-medium text-black transition-all duration-300 hover:border-black hover:bg-black hover:text-white sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <span>Open ATS CV</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/galih-banu-ab207a318/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-black/20 bg-transparent px-5 py-3 text-xs font-medium text-black/80 transition-all duration-300 hover:border-black hover:bg-black hover:text-white sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://www.behance.net/gbanu16"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-black/20 bg-transparent px-5 py-3 text-xs font-medium text-black/80 transition-all duration-300 hover:border-black hover:bg-black hover:text-white sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <span>Behance</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </MotionReveal>

        {/* Right 3D tilted portrait column */}
        <MotionReveal delay={0.12} className="relative lg:col-span-5">
          <TiltedCard
            name={siteConfig.name}
            role={siteConfig.role}
            caption="Yup! That's Me"
            imageSrc={siteConfig.portrait}
          />

          {/* Handwritten 'try hovering' callout */}
          <div className="mt-5 flex items-center justify-center gap-2 text-black/55">
            <svg
              width="38"
              height="28"
              viewBox="0 0 42 30"
              fill="none"
              className="-mt-4 text-black/45"
              aria-hidden="true"
            >
              <path
                d="M36 26 C 22 24, 14 16, 10 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M6 10 L10 3 L16 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-[family-name:var(--font-cedarville)] text-xl tracking-wide">
              try hovering or tapping
            </span>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

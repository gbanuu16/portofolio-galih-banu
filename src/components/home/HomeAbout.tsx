import Link from "next/link";
import { FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { TiltedCard } from "@/components/TiltedCard";

export function HomeAbout() {
  return (
    <section
      data-theme="light"
      className="relative bg-white px-4 py-24 text-black sm:px-6 md:px-8 md:py-32 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-12">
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
            className="font-[family-name:var(--font-big-shoulders)] text-5xl font-extrabold text-black uppercase sm:text-6xl md:text-7xl"
          >
            Engineer. Designer.
            <br />
            Motion Creator<span className="text-[var(--color-accent)]">.</span>
          </h2>

          <div className="max-w-2xl space-y-5 text-base leading-[1.618] font-normal text-black/70 sm:text-lg">
            <p>
              Hey! I&apos;m <strong className="font-semibold text-black">{siteConfig.name}</strong>, a
              Creative Technologist focused on building thoughtful software,
              high-impact visual systems, and kinetic storytelling. My path
              started in graphic design and motion graphics, then expanded into
              full-stack engineering and AI-native video pipelines.
            </p>
            <p>
              These days, I help brands, creators, and startups ship fast web
              applications, expressive editorial interfaces, motion design
              systems, and next-generation AI-assisted video edits — all under
              one cohesive creative direction.
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/resume"
              className="group inline-flex items-center gap-3 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:scale-[1.02] hover:bg-neutral-800"
            >
              <FileText className="h-4 w-4 text-[var(--color-accent-lime)]" />
              <span>View Resume</span>
            </Link>
          </div>
        </MotionReveal>

        {/* Right 3D tilted portrait column */}
        <MotionReveal delay={0.12} className="relative lg:col-span-5">
          <TiltedCard
            name={siteConfig.name}
            role={siteConfig.role}
            caption="Yup! That's Me"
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
              try hovering
            </span>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

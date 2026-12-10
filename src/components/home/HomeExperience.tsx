import { MotionReveal } from "@/components/MotionReveal";

const experiences = [
  {
    index: "1",
    role: "Creative Technologist & AI Video Systems",
    company: "Independent Studio",
    period: "Jan 2026 - Present",
  },
  {
    index: "2",
    role: "Software Engineer (Full-Stack & Interactive UI)",
    company: "Digital Product Builds",
    period: "Aug 2025 - Dec 2025",
  },
  {
    index: "3",
    role: "AI-Native Video Editor & Motion Designer",
    company: "Creator & Brand Campaigns",
    period: "Feb 2025 - Jul 2025",
  },
  {
    index: "4",
    role: "Graphic Designer & Brand Visualist",
    company: "Freelance Collaborations",
    period: "2024 - Present",
  },
  {
    index: "5",
    role: "Open Source & Creative Tooling Builder",
    company: "GitHub Community",
    period: "2024 - Present",
  },
];

const stackRowA = [
  "NEXT.JS",
  "TYPESCRIPT",
  "REACT",
  "TAILWIND CSS",
  "FRAMER MOTION",
  "AFTER EFFECTS",
  "FIGMA",
  "REMOTION",
  "AI VIDEO",
  "NODE.JS",
];

const stackRowB = [
  "MOTION GRAPHICS",
  "GRAPHIC DESIGN",
  "GOOGLE VEO",
  "DAVINCI RESOLVE",
  "FFMPEG",
  "GSAP",
  "ILLUSTRATOR",
  "PHOTOSHOP",
  "PYTHON",
  "VERCEL",
];

export function HomeExperience() {
  return (
    <section
      data-theme="light"
      className="relative overflow-hidden bg-white pt-24 pb-20 text-black md:pt-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
        <MotionReveal>
          <h2
            style={{ letterSpacing: "var(--tracking-heading)" }}
            className="mb-12 font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.88] font-extrabold text-black uppercase sm:text-7xl md:text-8xl"
          >
            Experience<span className="text-[var(--color-accent)]">.</span>
          </h2>
        </MotionReveal>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {experiences.map((exp, idx) => (
            <MotionReveal key={exp.index} delay={idx * 0.05}>
              <div className="group grid grid-cols-1 items-baseline gap-2 py-6 transition-colors duration-300 hover:bg-black/[0.025] sm:grid-cols-12 sm:px-4">
                <span className="font-mono text-sm text-black/35 sm:col-span-1">
                  0{exp.index}
                </span>
                <h3 className="text-xl font-medium tracking-tight text-black transition-transform duration-300 group-hover:translate-x-1 sm:col-span-5 sm:text-2xl">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-black/65 sm:col-span-3">
                  {exp.company}
                </p>
                <p className="font-mono text-xs text-black/45 sm:col-span-3 sm:text-right">
                  ( {exp.period} )
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Dual counter-scrolling bold tech & creative stack marquee */}
      <div className="mt-20 space-y-3">
        <div className="overflow-hidden border-y border-black/10 bg-black py-4 text-[var(--color-accent-lime)]">
          <div className="animate-marquee flex w-max items-center gap-7">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-7">
                {stackRowA.map((item) => (
                  <div key={`${dup}-${item}`} className="flex items-center gap-7">
                    <span className="font-[family-name:var(--font-big-shoulders)] text-3xl font-extrabold tracking-wider uppercase sm:text-4xl">
                      {item}
                    </span>
                    <span className="text-white/50">✦</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden border-b border-black/10 bg-neutral-100 py-4 text-black">
          <div className="animate-marquee-reverse flex w-max items-center gap-7">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-7">
                {stackRowB.map((item) => (
                  <div key={`${dup}-${item}`} className="flex items-center gap-7">
                    <span className="font-[family-name:var(--font-big-shoulders)] text-3xl font-extrabold tracking-wider uppercase sm:text-4xl">
                      {item}
                    </span>
                    <span className="text-[var(--color-accent)]">✦</span>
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

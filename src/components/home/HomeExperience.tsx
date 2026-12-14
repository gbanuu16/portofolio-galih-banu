import { MotionReveal } from "@/components/MotionReveal";

const experiences = [
  {
    index: "1",
    role: "Video Editor, Motion Designer & Graphic Designer",
    company: "Programmer Zaman Now · Full-time",
    period: "Oct 2025 — Present",
  },
  {
    index: "2",
    role: "Video Editor & Graphic Designer (Cross-Unit)",
    company: "Glamstitch Konveksi (PZN Group) · Full-time",
    period: "May 2026 — Present",
  },
  {
    index: "3",
    role: "Graphic Design Intern",
    company: "PT. Dighouse Nusantara · MBKM Remote",
    period: "Feb 2025 — May 2025",
  },
  {
    index: "4",
    role: "Customer Service Intern",
    company: "Bank Woori Saudara KC Subang · MBKM",
    period: "Mar 2025 — Jun 2025",
  },
  {
    index: "5",
    role: "Computer Technician Intern",
    company: "ELSE Computer",
    period: "2020 — 2021",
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
  "REMOTION",
  "THREE.JS",
  "HYPERFRAMES",
  "FFMPEG",
  "ELEVENLABS API",
  "WHISPER",
  "VEO 3",
  "FIGMA",
  "PHOTOSHOP",
  "ILLUSTRATOR",
  "CAPCUT",
  "OBS STUDIO",
];

export function HomeExperience() {
  return (
    <section
      data-theme="light"
      className="relative overflow-hidden bg-white pt-24 pb-20 text-black md:pt-32"
    >
      <div
        aria-hidden="true"
        className="bg-light-editorial pointer-events-none absolute inset-0 opacity-75"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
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
              <div className="group grid grid-cols-1 items-baseline gap-y-2 py-6 transition-colors duration-300 hover:bg-black/[0.025] sm:grid-cols-12 sm:gap-x-6 sm:px-4">
                <span className="font-mono text-sm text-black/35 sm:col-span-1">
                  0{exp.index}
                </span>
                <h3 className="text-xl font-medium tracking-tight text-black transition-transform duration-300 group-hover:translate-x-1 sm:col-span-5 sm:text-2xl">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-black/65 sm:col-span-4">
                  {exp.company}
                </p>
                <p className="font-mono text-xs text-black/45 sm:col-span-2 sm:text-right">
                  {exp.period}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Dual counter-scrolling bold tech & creative stack marquee */}
      <div className="relative z-10 mt-20 space-y-3">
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

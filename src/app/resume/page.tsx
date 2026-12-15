import type { Metadata } from "next";
import { ArrowUpRight, Award, Download, GraduationCap } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume & CV",
  description: `Curriculum Vitae and experience overview for ${siteConfig.fullName}.`,
};

const experienceItems = [
  {
    period: "Oct 2025 — Present",
    role: "Video Editor, Motion Designer & Graphic Designer",
    company: "Programmer Zaman Now · Full-time",
    bullets: [
      "Built code-driven video automation tools (JavaScript, React/Remotion, HTML/CSS, Python) with Claude Code, turning talking-head edits from transcription to 1080p render into a single pipeline.",
      "Edited educational programming YouTube videos (Binary Search, B+Tree, Heap & Priority Queue) with custom motion graphics demonstrating step-by-step algorithm execution.",
      "Produced short-form content (YouTube Shorts, Reels, TikTok), including 3D cartoon & lip-synced 3D voxel character animations powered by three.js.",
      "Integrated AI services into production workflows: Claude Code with Remotion & HyperFrames for code-driven motion graphics, ElevenLabs API for voiceover, and Whisper for word-synced captions.",
      "Designed channel visual assets, operated cameras, and ran live streaming production via OBS Studio.",
    ],
  },
  {
    period: "May 2026 — Present",
    role: "Video Editor & Graphic Designer (Cross-Unit Assignment)",
    company: "Glamstitch Konveksi — Programmer Zaman Now Group · Full-time",
    bullets: [
      "Owned end-to-end promotional content production: ideation, scripting, shooting, editing, and social media publishing.",
      "Produced the Glamstitch apparel product catalog (model lookbooks, fabric references, and shirt colorways) using AI Flow.",
      "Designed custom T-shirts tailored to customer briefs along with promotional posters and marketing visual assets.",
    ],
  },
  {
    period: "Feb 2025 — May 2025",
    role: "Graphic Design Intern",
    company: "PT. Dighouse Nusantara · MBKM · Remote",
    bullets: [
      "Designed social media visuals (Instagram, Facebook), digital banners, and posters for digital marketing campaigns.",
    ],
  },
];

const otherExperienceItems = [
  {
    period: "Mar 2025 — Jun 2025",
    role: "Customer Service Intern (MBKM)",
    org: "Bank Woori Saudara KC Subang",
  },
  {
    period: "2020 — 2021",
    role: "Computer Technician Intern",
    org: "ELSE Computer — hardware/software installation, configuration, and troubleshooting",
  },
];

const educationItems = [
  {
    period: "2022 — 2026",
    school: "Universitas Subang",
    major: "S1 Sistem Informasi",
    detail: "IPK 3.47 · Graduated May 2026 · Ketua Kelompok KKNM (Jul — Aug 2025)",
  },
  {
    period: "2019 — 2021",
    school: "SMKN 1 Cikaum",
    major: "Rekayasa Perangkat Lunak (Software Engineering)",
    detail: "Vocational foundation in web development, software fundamentals, and IT hardware.",
  },
];

const skillMatrix = [
  {
    group: "Web Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "SvelteKit (Svelte 5)",
      "Tailwind CSS",
      "PHP",
      "CodeIgniter 4 (MVC)",
      "Responsive Web Design",
    ],
  },
  {
    group: "Backend, Database & DevOps",
    skills: [
      "Bun",
      "Elysia",
      "REST API",
      "MySQL",
      "Drizzle ORM",
      "JWT Auth",
      "Zod",
      "Swagger",
      "Git & GitHub",
      "GitHub Actions (CI/CD)",
      "Railway",
    ],
  },
  {
    group: "Creative Coding & Automation",
    skills: [
      "React (Remotion)",
      "three.js (WebGL)",
      "HyperFrames",
      "Python",
      "FFmpeg",
      "zsh / bash",
    ],
  },
  {
    group: "AI-Assisted Development",
    skills: [
      "Claude Code (Custom Skills & MCP)",
      "Remotion & HyperFrames (AI Motion)",
      "Prompt Engineering",
      "ElevenLabs API",
      "Whisper",
      "AI Flow (Apparel Catalog)",
    ],
  },
  {
    group: "UI/UX, Graphic Design & Video",
    skills: [
      "Figma",
      "UI/UX Design",
      "Brand Identity",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Canva",
      "Motion Graphics",
      "Color Grading",
      "CapCut",
      "OBS Studio",
    ],
  },
];

const certifications = [
  {
    name: "UI/UX Designer",
    issuer: "Alison — March 2024",
  },
  {
    name: "Internship Certificate — Graphic Design",
    issuer: "PT. Dighouse Nusantara — 2025",
  },
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-transparent px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 md:px-8 md:pt-36 lg:px-12 print:bg-white print:px-0 print:py-4">
      <div className="mx-auto max-w-4xl space-y-10">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
                Curriculum Vitae · 2026
              </p>
              <h1 className="font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
                Resume<span className="text-[var(--color-accent)]">.</span>
              </h1>
            </div>

            <div className="print:hidden flex flex-wrap items-center gap-2.5">
              <a
                href={siteConfig.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-lime)] px-5 py-2.5 font-mono text-xs font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                <span>Open ATS CV</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.cvUrl}
                download="CV_Galih_Banu_2026.html"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-white transition-colors hover:border-white/35 hover:bg-white/10"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </a>
              <PrintResumeButton />
            </div>
          </div>

          <div className="mt-6 space-y-2 text-sm font-light text-white/65 sm:text-base">
            <p className="font-medium text-white">
              {siteConfig.fullName} — {siteConfig.headline}
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-white/50">
              <span>{siteConfig.location}</span>
              <span>·</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-white"
              >
                {siteConfig.email}
              </a>
              <span>·</span>
              <span>{siteConfig.phone}</span>
              <span>·</span>
              <a
                href="https://www.linkedin.com/in/galih-banu-ab207a318/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                linkedin.com/in/galih-banu-ab207a318
              </a>
            </p>
          </div>
        </MotionReveal>

        {/* Professional Summary */}
        <MotionReveal delay={0.05}>
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="mb-4 font-mono text-xs tracking-[0.3em] text-[var(--color-accent-lime)] uppercase">
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed font-light text-white/75 sm:text-base">
              Web Developer with a Bachelor&apos;s degree in Information Systems
              (S1 Sistem Informasi, background in Vocational Software
              Engineering) and hands-on experience as a Video Editor, Motion
              Designer, and Graphic Designer. Builds full-stack web applications
              using SvelteKit, TypeScript, Bun/Elysia, MySQL, and
              PHP/CodeIgniter 4 while designing UI/UX in Figma prior to
              implementation. Experienced in AI-assisted development with Claude
              Code — engineering automated video &amp; 3D motion production
              pipelines using HTML/CSS, React (Remotion), three.js, and Python
              at Programmer Zaman Now.
            </p>
          </section>
        </MotionReveal>

        {/* Work Experience */}
        <MotionReveal delay={0.08}>
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="mb-6 font-mono text-xs tracking-[0.3em] text-[var(--color-accent-lime)] uppercase">
              Work Experience
            </h2>
            <div className="space-y-8">
              {experienceItems.map((item) => (
                <div
                  key={`${item.company}-${item.period}`}
                  className="border-b border-white/[0.06] pb-6 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-medium text-white">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs text-white/45">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs text-white/55">
                    {item.company}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm font-light text-white/70">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <h3 className="mb-4 font-mono text-[11px] tracking-[0.28em] text-white/45 uppercase">
                Other Experience
              </h3>
              <div className="space-y-3">
                {otherExperienceItems.map((item) => (
                  <div
                    key={item.role}
                    className="flex flex-col justify-between gap-1 text-sm sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <span className="font-medium text-white">
                        {item.role}
                      </span>{" "}
                      <span className="font-light text-white/60">
                        — {item.org}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-white/45">
                      {item.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </MotionReveal>

        {/* Education */}
        <MotionReveal delay={0.1}>
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-2.5">
              <GraduationCap className="h-4 w-4 text-[var(--color-accent-lime)]" />
              <h2 className="font-mono text-xs tracking-[0.3em] text-[var(--color-accent-lime)] uppercase">
                Education
              </h2>
            </div>
            <div className="space-y-6">
              {educationItems.map((edu) => (
                <div
                  key={edu.school}
                  className="border-b border-white/[0.06] pb-5 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-medium text-white">
                      {edu.school}
                    </h3>
                    <span className="font-mono text-xs text-white/45">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-white/80">
                    {edu.major}
                  </p>
                  <p className="mt-1 text-xs font-light text-white/55">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </MotionReveal>

        {/* Technical Skills */}
        <MotionReveal delay={0.12}>
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <h2 className="mb-6 font-mono text-xs tracking-[0.3em] text-[var(--color-accent-lime)] uppercase">
              Technical Skills
            </h2>
            <div className="space-y-6">
              {skillMatrix.map((row) => (
                <div key={row.group}>
                  <h3 className="mb-3 text-sm font-medium text-white/80">
                    {row.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {row.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-white/75"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </MotionReveal>

        {/* Certifications & Languages */}
        <MotionReveal delay={0.14}>
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-2.5">
              <Award className="h-4 w-4 text-[var(--color-accent-lime)]" />
              <h2 className="font-mono text-xs tracking-[0.3em] text-[var(--color-accent-lime)] uppercase">
                Certifications &amp; Languages
              </h2>
            </div>
            <div className="space-y-3 text-sm">
              {certifications.map((cert) => (
                <div key={cert.name}>
                  <span className="font-medium text-white">{cert.name}</span>{" "}
                  <span className="font-light text-white/60">
                    — {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-white/[0.06] pt-4 font-mono text-xs text-white/55">
              Languages: Indonesian (Native) · English (Basic)
            </p>
          </section>
        </MotionReveal>
      </div>
    </main>
  );
}

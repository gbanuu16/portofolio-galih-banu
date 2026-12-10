import { siteConfig } from "@/data/site";

const disciplineDetails = [
  {
    index: "01",
    title: "Software Engineering",
    summary:
      "Full-stack web apps, interactive frontends, creative tooling, and production TypeScript systems.",
  },
  {
    index: "02",
    title: "Graphic Design",
    summary:
      "Brand identity, editorial layouts, typography systems, and high-contrast digital art direction.",
  },
  {
    index: "03",
    title: "Motion Graphics",
    summary:
      "Kinetic typography, UI motion systems, visual rhythm, and dynamic broadcast/social packages.",
  },
  {
    index: "04",
    title: "AI-Native Video Editing",
    summary:
      "Generative video workflows, automated edit pipelines, and hybrid human + AI storytelling.",
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* Subtle ambient background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-4 py-8 sm:px-6 md:px-8 lg:px-12">
        {/* Top bar */}
        <header className="flex items-center justify-between border-b border-white/[0.08] pb-6">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.28em] text-white/70 uppercase">
              {siteConfig.name}
            </span>
          </div>

          <div className="flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-light text-white/70">
              {siteConfig.availability}
            </span>
          </div>
        </header>

        {/* Hero section */}
        <section className="py-16 md:py-24">
          <p className="mb-5 font-mono text-xs tracking-[0.38em] text-white/45 uppercase">
            {siteConfig.role}
          </p>

          <h1 className="font-[family-name:var(--font-big-shoulders)] text-7xl leading-[0.84] font-extrabold tracking-tight text-white uppercase sm:text-8xl md:text-9xl lg:text-[10.5rem]">
            {siteConfig.name}
            <span className="text-[var(--color-accent)]">.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed font-light text-white/65 sm:text-xl">
            {siteConfig.bio}
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {siteConfig.disciplines.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-white/75"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* Four core pillars */}
        <section className="border-t border-white/[0.08] py-12">
          <div className="mb-8 flex items-end justify-between">
            <p className="font-mono text-xs tracking-[0.32em] text-white/40 uppercase">
              Core Disciplines
            </p>
            <span className="font-mono text-xs text-white/35">
              STAGE 01 / FOUNDATION
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {disciplineDetails.map((item) => (
              <article
                key={item.index}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/[0.16] hover:bg-white/[0.04]"
              >
                <span className="font-mono text-xs text-white/35">
                  {item.index}
                </span>
                <h2 className="mt-4 text-lg font-medium tracking-tight text-white">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed font-light text-white/55">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Minimal footer for Stage 1 */}
        <footer className="flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Built incrementally
            with Next.js &amp; Tailwind CSS.
          </p>
          <div className="flex flex-wrap gap-5">
            {siteConfig.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}

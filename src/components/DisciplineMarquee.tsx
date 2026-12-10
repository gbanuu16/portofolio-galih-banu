import { siteConfig } from "@/data/site";

export function DisciplineMarquee() {
  const items = [
    ...siteConfig.disciplines,
    "Creative Direction",
    "Next.js & TypeScript",
    "Kinetic Typography",
    "Generative Film",
  ];

  return (
    <div
      aria-label="Creative disciplines ticker"
      className="relative overflow-hidden border-y border-white/[0.08] bg-white/[0.015] py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-black to-transparent" />

      <div className="animate-marquee flex w-max items-center gap-8">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-8">
            {items.map((label) => (
              <div key={`${dup}-${label}`} className="flex items-center gap-8">
                <span className="font-[family-name:var(--font-big-shoulders)] text-2xl font-bold tracking-wider text-white/75 uppercase sm:text-3xl">
                  {label}
                </span>
                <span className="text-sm text-[var(--color-accent)]">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

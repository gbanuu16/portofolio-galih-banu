import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { ContactActions } from "@/components/ContactActions";

export const metadata: Metadata = {
  title: "Contact & Links",
  description: `Connect with ${siteConfig.name} for projects and collaborations.`,
};

export default function LinksPage() {
  return (
    <main className="min-h-screen bg-transparent px-4 pt-24 pb-16 sm:px-6 sm:pt-28 sm:pb-24 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-4xl space-y-12">
        <MotionReveal>
          <p className="mb-5 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
            Contact &amp; Socials
          </p>
          <h1 className="font-[family-name:var(--font-big-shoulders)] text-5xl leading-[0.88] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
            Let&apos;s Work
            <br />
            Together<span className="text-[var(--color-accent)]">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg font-light text-white/60">
            {siteConfig.availability}. Copy my email, start a quick brief, or
            connect on any platform below.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <ContactActions />
        </MotionReveal>

        <MotionReveal delay={0.14}>
          <div>
            <h2 className="font-pixel mb-4 text-[11px] tracking-[0.22em] text-[var(--color-accent-cyan)] uppercase">
              SOCIAL PROFILES //
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-panel pixel-panel-hover group flex items-center justify-between p-5"
                >
                  <div>
                    <p className="font-[family-name:var(--font-big-shoulders)] text-xl font-bold text-white uppercase group-hover:text-[var(--color-accent-lime)]">
                      {social.label}
                    </p>
                    <p className="mt-1 font-mono text-xs text-white/50">
                      {social.handle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[var(--color-accent-lime)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </main>
  );
}

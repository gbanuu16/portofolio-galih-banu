import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";

export const metadata: Metadata = {
  title: "Contact & Links",
  description: `Connect with ${siteConfig.name} for projects and collaborations.`,
};

export default function LinksPage() {
  return (
    <main className="min-h-screen bg-background px-4 pt-28 pb-24 sm:px-6 md:px-8 md:pt-36 lg:px-12">
      <div className="mx-auto max-w-4xl space-y-12">
        <MotionReveal>
          <p className="mb-5 font-mono text-xs tracking-[0.4em] text-white/40 uppercase">
            Contact &amp; Socials
          </p>
          <h1 className="font-[family-name:var(--font-big-shoulders)] text-6xl leading-[0.86] font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
            Let&apos;s Work
            <br />
            Together<span className="text-[var(--color-accent)]">.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg font-light text-white/60">
            {siteConfig.availability}. Reach out directly via email or connect
            on any platform below.
          </p>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <a
            href={`mailto:${siteConfig.email}`}
            className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.03] p-6 transition-all duration-300 hover:border-white/35 hover:bg-white/[0.06] sm:p-8"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
                <Mail className="h-5 w-5 text-white" />
              </span>
              <div>
                <p className="font-mono text-xs tracking-wider text-white/45 uppercase">
                  Direct Email
                </p>
                <p className="mt-1 text-lg text-white sm:text-xl">
                  {siteConfig.email}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-white/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </a>
        </MotionReveal>

        <MotionReveal delay={0.14}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {siteConfig.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.05]"
              >
                <div>
                  <p className="text-lg font-medium text-white">
                    {social.label}
                  </p>
                  <p className="mt-1 font-mono text-xs text-white/45">
                    {social.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </a>
            ))}
          </div>
        </MotionReveal>
      </div>
    </main>
  );
}

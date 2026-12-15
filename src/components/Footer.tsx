import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="print:hidden relative z-10 overflow-hidden border-t border-white/[0.08] bg-black/65 text-white backdrop-blur-[2px]">
      {/* Subtle radial & grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 45%, rgba(255,46,46,0.06) 0%, transparent 45%), radial-gradient(circle at 82% 80%, rgba(255,255,255,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 md:px-8 md:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Contact CTA */}
          <div className="space-y-4 md:col-span-5">
            <h3 className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
              Get in Touch
            </h3>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex max-w-full items-center gap-3 text-base font-light text-white/85 transition-colors hover:text-white sm:text-xl"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors group-hover:border-white/35">
                <Mail className="h-4 w-4 text-white/70 group-hover:text-white" />
              </span>
              <span className="min-w-0 break-all">{siteConfig.email}</span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed font-light text-white/50">
              {siteConfig.availability}. Available for software engineering,
              visual direction, motion design, and AI-native video pipelines.
            </p>
          </div>

          {/* Navigation list */}
          <div className="space-y-4 md:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2.5 text-sm font-light text-white/60 transition-colors hover:text-white"
                  >
                    <span className="h-px w-4 bg-white/20 transition-all duration-300 group-hover:w-7 group-hover:bg-white" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div className="space-y-4 md:col-span-4">
            <h3 className="font-mono text-xs tracking-[0.3em] text-white/40 uppercase">
              Connect
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 md:grid-cols-1">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 text-xs text-white/70 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.05] hover:text-white sm:px-4 sm:py-3 sm:text-sm"
                >
                  <span className="truncate">{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/35 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white sm:h-4 sm:w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Display signature + legal row */}
        <div className="mt-12 border-t border-white/[0.08] pt-8 sm:mt-16 sm:pt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="font-[family-name:var(--font-big-shoulders)] text-5xl leading-none font-extrabold tracking-tight text-white uppercase sm:text-7xl md:text-8xl">
              {siteConfig.name}
              <sup className="ml-1 text-2xl font-normal text-white/40">™</sup>
            </h2>

            <div className="flex flex-col gap-2 text-xs text-white/40 md:items-end">
              <p>
                {new Date().getFullYear()} — All rights reserved · Designed
                &amp; Developed by {siteConfig.name}
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={siteConfig.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent-lime)]/80 transition-colors hover:text-[var(--color-accent-lime)]"
                >
                  ATS CV (2026)
                </a>
                <Link
                  href="/legal/privacy"
                  className="transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/legal/terms"
                  className="transition-colors hover:text-white"
                >
                  Terms of Use
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

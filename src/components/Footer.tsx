import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import {
  PixelAvatarSprite,
  PixelDitherDivider,
  PixelSparkle,
} from "@/components/pixel/PixelSprites";

export function Footer() {
  return (
    <footer className="print:hidden relative z-10 overflow-hidden bg-[#07070b] text-white">
      <PixelDitherDivider accent="#e8ff00" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 md:px-8 md:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Contact CTA + Pixel Emblem */}
          <div className="space-y-5 md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden border-2 border-[var(--color-accent-lime)]/60 bg-[#07070b] shadow-[3px_3px_0_#000]">
                <Image
                  src="/images/pixel/tech-emblem.jpg"
                  alt="Galih Banu Dark Pixel CRT Emblem"
                  fill
                  sizes="56px"
                  className="pixelated object-cover"
                />
              </div>
              <div>
                <h3 className="font-pixel text-[11px] tracking-[0.22em] text-[var(--color-accent-lime)] uppercase">
                  GET IN TOUCH //
                </h3>
                <p className="font-mono text-[11px] text-white/50">
                  SYS.STATUS: READY FOR QUESTS
                </p>
              </div>
            </div>

            <a
              href={`mailto:${siteConfig.email}`}
              className="pixel-btn group inline-flex max-w-full items-center gap-3 px-4 py-3 text-sm font-medium text-white sm:text-base"
            >
              <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent-lime)]" />
              <span className="min-w-0 break-all font-mono">
                {siteConfig.email}
              </span>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              {siteConfig.availability}. Available for software engineering,
              visual direction, motion design, and AI-native video pipelines.
            </p>
          </div>

          {/* Navigation list */}
          <div className="space-y-4 md:col-span-3">
            <h3 className="font-pixel text-[11px] tracking-[0.22em] text-white/45 uppercase">
              NAVIGATION
            </h3>
            <ul className="space-y-2.5">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 font-mono text-sm text-white/65 transition-colors hover:text-[var(--color-accent-lime)]"
                  >
                    <span className="font-pixel text-[10px] text-[var(--color-accent)] transition-transform group-hover:translate-x-1">
                      &gt;
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div className="space-y-4 md:col-span-4">
            <h3 className="font-pixel text-[11px] tracking-[0.22em] text-white/45 uppercase">
              CONNECT
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 md:grid-cols-1">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-panel pixel-panel-hover group flex items-center justify-between gap-2 px-3.5 py-2.5 font-mono text-xs text-white/80 sm:px-4 sm:py-3 sm:text-sm"
                >
                  <span className="truncate">{social.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--color-accent-lime)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Display signature + legal row */}
        <div className="mt-12 border-t-2 border-white/12 pt-8 sm:mt-16 sm:pt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-4">
              <PixelAvatarSprite
                size={48}
                className="animate-pixel-bob hidden shrink-0 sm:block"
              />
              <h2 className="pixel-text-shadow-sm font-[family-name:var(--font-big-shoulders)] text-5xl leading-none font-bold tracking-tight text-white uppercase sm:text-6xl md:text-7xl">
                {siteConfig.name}
                <sup className="ml-1 font-pixel text-lg font-normal text-[var(--color-accent-lime)]">
                  ™
                </sup>
              </h2>
            </div>

            <div className="flex flex-col gap-2 font-mono text-xs text-white/45 md:items-end">
              <p className="flex items-center gap-2">
                <PixelSparkle color="#e8ff00" size={12} />
                <span>
                  {new Date().getFullYear()} · DARK PIXEL EDITION ·{" "}
                  {siteConfig.name}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={siteConfig.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent-lime)] transition-colors hover:underline"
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

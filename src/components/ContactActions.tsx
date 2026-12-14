"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";

const INQUIRY_TOPICS = [
  "Software Engineering",
  "Graphic Design",
  "Motion Graphics",
  "AI-Native Video Editing",
  "Full Creative Direction",
];

export function ContactActions() {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(INQUIRY_TOPICS[0]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${selectedTopic}`
  )}&body=${encodeURIComponent(
    `Hi ${siteConfig.shortName},\n\nI'd love to collaborate on a ${selectedTopic} project.\n\nTimeline & brief:\n`
  )}`;

  const whatsappDigits = siteConfig.phone.replace(/\D/g, "").replace(/^0/, "62");
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    `Halo ${siteConfig.shortName}, saya tertarik berdiskusi tentang proyek ${selectedTopic}.`
  )}`;

  return (
    <div className="space-y-6">
      {/* Direct Email card with one-click Copy */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]">
            <Mail className="h-5 w-5 text-white" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-xs tracking-wider text-white/45 uppercase">
              Direct Email
            </p>
            <p className="mt-1 break-all text-base text-white sm:text-xl">
              {siteConfig.email}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 font-mono text-xs text-white transition-colors hover:border-white/35 hover:bg-white/10"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 font-mono text-xs font-semibold text-black transition-transform hover:scale-[1.02]"
          >
            <span>Open Mail</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Quick Project Brief Launcher */}
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[var(--color-accent-lime)]" />
          <p className="font-mono text-xs tracking-[0.25em] text-white/60 uppercase">
            Quick Project Inquiry
          </p>
        </div>
        <p className="mb-5 text-sm font-light text-white/60">
          Pick what you need help with to launch a pre-filled email brief:
        </p>

        <div className="mb-6 flex flex-wrap gap-2">
          {INQUIRY_TOPICS.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-semibold text-black"
                    : "border-white/12 bg-white/[0.03] text-white/65 hover:border-white/30 hover:text-white"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent-lime)] px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat via WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-sm text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <span>Email Brief for {selectedTopic}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

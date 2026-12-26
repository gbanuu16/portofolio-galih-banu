"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { PixelSparkle, PixelWindowBar } from "@/components/pixel/PixelSprites";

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

  return (
    <div className="space-y-6">
      {/* Direct Email card with one-click Copy */}
      <div className="pixel-panel overflow-hidden">
        <PixelWindowBar title="DIRECT_MAIL.SYS" tag="ONLINE" accent="lime" />
        <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="flex min-w-0 items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[var(--color-accent-lime)]/60 bg-[#07070b]">
              <Mail className="h-5 w-5 text-[var(--color-accent-lime)]" />
            </span>
            <div className="min-w-0">
              <p className="font-pixel text-[10px] tracking-wider text-white/50 uppercase">
                Direct Email
              </p>
              <p className="mt-1 break-all font-mono text-base text-white sm:text-lg">
                {siteConfig.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="pixel-btn cursor-pointer gap-2 px-4 py-2.5 font-pixel text-[11px] uppercase"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--color-accent-cyan)]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${siteConfig.email}`}
              className="pixel-btn-lime gap-1.5 px-4 py-2.5 font-pixel text-[11px] font-bold uppercase"
            >
              <span>Open Mail</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Quick Project Brief Launcher */}
      <div className="pixel-panel overflow-hidden">
        <PixelWindowBar title="QUEST_BRIEF_BUILDER.EXE" tag="SELECT" accent="cyan" />
        <div className="p-6 sm:p-7">
          <div className="mb-3 flex items-center gap-2">
            <PixelSparkle color="#e8ff00" size={14} />
            <p className="font-pixel text-[11px] tracking-[0.18em] text-white/80 uppercase">
              Quick Project Inquiry
            </p>
          </div>
          <p className="mb-5 text-sm text-white/60">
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
                  className={`cursor-pointer border-2 px-3.5 py-1.5 font-pixel text-[10px] uppercase transition-all duration-100 ${
                    active
                      ? "border-[var(--color-accent-lime)] bg-[var(--color-accent-lime)] font-bold text-black shadow-[3px_3px_0_#ff2e4c]"
                      : "border-white/15 bg-[#07070b] text-white/70 hover:border-[var(--color-accent-lime)] hover:text-white"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={mailtoHref}
              className="pixel-btn-lime max-w-full gap-2 px-5 py-3 font-pixel text-[11px] font-bold uppercase"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span className="truncate">Email Brief: {selectedTopic}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

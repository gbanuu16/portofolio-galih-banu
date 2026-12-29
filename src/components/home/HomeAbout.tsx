import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { siteConfig } from "@/data/site";
import { MotionReveal } from "@/components/MotionReveal";
import { TiltedCard } from "@/components/TiltedCard";
import {
  PixelAvatarSprite,
  PixelDitherDivider,
  PixelStatBar,
  PixelWindowBar,
} from "@/components/pixel/PixelSprites";

export function HomeAbout() {
  return (
    <section className="bg-pixel-checker relative overflow-hidden text-white">
      <PixelDitherDivider accent="#e8ff00" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:px-8 md:py-28 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left RPG Character Dossier Window */}
          <MotionReveal className="lg:col-span-7">
            <div className="pixel-panel overflow-hidden">
              <PixelWindowBar
                title="PLAYER_01 // CHARACTER_SHEET.MD"
                tag="LVL 26"
                accent="lime"
              />

              <div className="space-y-6 p-5 sm:p-8">
                <div className="flex items-center gap-3">
                  <PixelAvatarSprite size={42} className="shrink-0" />
                  <div>
                    <p className="font-pixel text-[10px] tracking-[0.2em] text-[var(--color-accent-cyan)] uppercase">
                      CLASS: CREATIVE TECHNOLOGIST
                    </p>
                    <p className="font-mono text-xs text-white/55">
                      BASE: {siteConfig.location} · IPK 3.47
                    </p>
                  </div>
                </div>

                <h2
                  style={{
                    letterSpacing: "var(--tracking-heading)",
                    lineHeight: "0.94",
                  }}
                  className="pixel-text-shadow-sm font-[family-name:var(--font-big-shoulders)] text-4xl font-bold text-white uppercase sm:text-5xl md:text-6xl"
                >
                  Engineer. Designer.
                  <br />
                  Motion Creator
                  <span className="text-[var(--color-accent)]">.</span>
                </h2>

                <div className="space-y-4 text-sm leading-[1.68] text-white/75 sm:text-base">
                  <p>
                    Hey! I&apos;m{" "}
                    <strong className="font-semibold text-[var(--color-accent-lime)]">
                      {siteConfig.fullName}
                    </strong>
                    , a Web Developer (S1 Sistem Informasi, Universitas Subang ·
                    SMK RPL) who also works full-time as a Video Editor, Motion
                    Designer, and Graphic Designer. I build full-stack web apps
                    with SvelteKit, TypeScript, Bun/Elysia, MySQL, and
                    CodeIgniter 4 — designing my own UI/UX in Figma before
                    shipping production code.
                  </p>
                  <p>
                    At{" "}
                    <strong className="font-semibold text-white">
                      Programmer Zaman Now
                    </strong>
                    , I bridge both worlds of video production: editing full
                    long-form episodes on{" "}
                    <strong className="font-semibold text-white">
                      @khannedy
                    </strong>{" "}
                    100% manually in CapCut without AI, and engineering Full-AI
                    video pipelines on{" "}
                    <strong className="font-semibold text-white">
                      @ai-zaman-now
                    </strong>{" "}
                    powered by FFrames (Rust), custom Claude Code skills,
                    three.js, Remotion, and Python.
                  </p>
                </div>

                {/* RPG Segmented Pixel Skill Bars */}
                <div className="grid grid-cols-1 gap-4 border-y-2 border-white/10 py-5 sm:grid-cols-2">
                  <PixelStatBar
                    label="FULL-STACK WEB"
                    value={94}
                    color="#e8ff00"
                  />
                  <PixelStatBar
                    label="AI VIDEO PIPELINES"
                    value={96}
                    color="#38ffd6"
                  />
                  <PixelStatBar
                    label="3D & MOTION GFX"
                    value={92}
                    color="#ff2e4c"
                  />
                  <PixelStatBar
                    label="UI/UX & GRAPHIC"
                    value={90}
                    color="#e8ff00"
                  />
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/resume"
                    className="pixel-btn-lime gap-2 px-5 py-3 font-pixel text-[11px] font-bold tracking-wider uppercase"
                  >
                    <FileText className="h-4 w-4" />
                    <span>View Resume</span>
                  </Link>
                  <a
                    href={siteConfig.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn gap-1.5 px-4 py-3 font-pixel text-[11px] tracking-wider uppercase"
                  >
                    <span>Open ATS CV</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-accent-lime)]" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/galih-banu-ab207a318/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn gap-1.5 px-4 py-3 font-pixel text-[11px] tracking-wider uppercase"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-accent-cyan)]" />
                  </a>
                  <a
                    href="https://www.behance.net/gbanu16"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn gap-1.5 px-4 py-3 font-pixel text-[11px] tracking-wider uppercase"
                  >
                    <span>Behance</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                  </a>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* Right 3D Tilted Dark Pixel Cartridge Portrait */}
          <MotionReveal delay={0.12} className="relative lg:col-span-5">
            <TiltedCard
              name={siteConfig.name}
              role={siteConfig.role}
              caption="YUP! THAT'S ME"
              imageSrc={siteConfig.portrait}
            />

            <div className="mt-5 flex items-center justify-center gap-2 font-pixel text-[10px] tracking-[0.18em] text-white/55 uppercase">
              <span className="animate-pixel-blink text-[var(--color-accent-lime)]">
                ▲
              </span>
              <span>HOVER OR TAP CARTRIDGE FOR 3D TILT</span>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

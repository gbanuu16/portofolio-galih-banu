import type { SVGProps } from "react";

/**
 * Crisp 16-bit / 8-bit SVG Pixel Art Sprite & Chrome Library
 * Every SVG uses shapeRendering="crispEdges" so edges stay razor-sharp on all DPRs.
 */

export function PixelBrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="44"
      height="24"
      viewBox="0 0 22 12"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      {/* Pixel "G" */}
      <rect x="1" y="1" width="7" height="2" fill="#e8ff00" />
      <rect x="1" y="3" width="2" height="6" fill="#e8ff00" />
      <rect x="1" y="9" width="7" height="2" fill="#e8ff00" />
      <rect x="6" y="5" width="2" height="4" fill="#e8ff00" />
      <rect x="4" y="5" width="2" height="2" fill="#e8ff00" />

      {/* Pixel "B" */}
      <rect x="11" y="1" width="6" height="2" fill="#f4f6ff" />
      <rect x="11" y="3" width="2" height="6" fill="#f4f6ff" />
      <rect x="11" y="5" width="6" height="2" fill="#f4f6ff" />
      <rect x="11" y="9" width="6" height="2" fill="#f4f6ff" />
      <rect x="17" y="2" width="2" height="3" fill="#f4f6ff" />
      <rect x="17" y="7" width="2" height="3" fill="#f4f6ff" />

      {/* Arcade crimson pixel dot */}
      <rect x="20" y="9" width="2" height="2" fill="#ff2e4c" />
    </svg>
  );
}

export function PixelSparkle({
  color = "#e8ff00",
  size = 16,
  className = "",
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 9 9"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      <rect x="4" y="0" width="1" height="2" fill={color} />
      <rect x="4" y="7" width="1" height="2" fill={color} />
      <rect x="0" y="4" width="2" height="1" fill={color} />
      <rect x="7" y="4" width="2" height="1" fill={color} />
      <rect x="3" y="2" width="3" height="5" fill={color} />
      <rect x="2" y="3" width="5" height="3" fill={color} />
      <rect x="4" y="4" width="1" height="1" fill="#ffffff" />
    </svg>
  );
}

export function PixelAvatarSprite({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {/* Headphones arch */}
      <rect x="3" y="1" width="10" height="1" fill="#ff2e4c" />
      <rect x="2" y="2" width="2" height="2" fill="#ff2e4c" />
      <rect x="12" y="2" width="2" height="2" fill="#ff2e4c" />
      <rect x="1" y="4" width="2" height="4" fill="#ff2e4c" />
      <rect x="13" y="4" width="2" height="4" fill="#ff2e4c" />

      {/* Hair / hood */}
      <rect x="4" y="2" width="8" height="2" fill="#1e2238" />
      <rect x="3" y="3" width="10" height="2" fill="#1e2238" />

      {/* Face */}
      <rect x="4" y="5" width="8" height="5" fill="#d9c6b0" />

      {/* Cyber neon-lime visor */}
      <rect x="3" y="5" width="10" height="3" fill="#0d0f18" />
      <rect x="4" y="6" width="3" height="1" fill="#e8ff00" />
      <rect x="9" y="6" width="3" height="1" fill="#e8ff00" />
      <rect x="7" y="6" width="2" height="1" fill="#38ffd6" />

      {/* Smile pixel */}
      <rect x="7" y="9" width="2" height="1" fill="#0d0f18" />

      {/* Dark cyber hoodie torso */}
      <rect x="3" y="10" width="10" height="5" fill="#181c2e" />
      <rect x="5" y="10" width="6" height="2" fill="#2a304d" />
      <rect x="7" y="12" width="2" height="2" fill="#e8ff00" />
      <rect x="2" y="11" width="1" height="4" fill="#111422" />
      <rect x="13" y="11" width="1" height="4" fill="#111422" />
    </svg>
  );
}

export function PixelIcon({
  kind,
  size = 20,
  className = "",
}: {
  kind: "ai" | "3d" | "code" | "edu" | "ux" | "design" | "play" | "trophy" | "bolt";
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {kind === "play" && (
        <>
          <rect x="2" y="1" width="2" height="10" fill="currentColor" />
          <rect x="4" y="2" width="2" height="8" fill="currentColor" />
          <rect x="6" y="3" width="2" height="6" fill="currentColor" />
          <rect x="8" y="4" width="2" height="4" fill="currentColor" />
          <rect x="10" y="5" width="1" height="2" fill="currentColor" />
        </>
      )}

      {kind === "ai" && (
        <>
          <rect x="3" y="2" width="6" height="1" fill="#e8ff00" />
          <rect x="2" y="3" width="8" height="6" fill="#1b2036" />
          <rect x="2" y="3" width="1" height="6" fill="#e8ff00" />
          <rect x="9" y="3" width="1" height="6" fill="#e8ff00" />
          <rect x="3" y="9" width="6" height="1" fill="#e8ff00" />
          <rect x="4" y="5" width="1" height="2" fill="#38ffd6" />
          <rect x="7" y="5" width="1" height="2" fill="#38ffd6" />
          <rect x="5" y="0" width="2" height="2" fill="#ff2e4c" />
          <rect x="0" y="5" width="2" height="2" fill="#e8ff00" />
          <rect x="10" y="5" width="2" height="2" fill="#e8ff00" />
        </>
      )}

      {kind === "3d" && (
        <>
          <rect x="4" y="1" width="4" height="1" fill="#e8ff00" />
          <rect x="2" y="2" width="8" height="2" fill="#e8ff00" />
          <rect x="1" y="4" width="5" height="6" fill="#38ffd6" />
          <rect x="6" y="4" width="5" height="6" fill="#1d2b44" />
          <rect x="2" y="10" width="8" height="1" fill="#38ffd6" />
          <rect x="5" y="4" width="2" height="6" fill="#07070b" />
        </>
      )}

      {kind === "code" && (
        <>
          <rect x="3" y="2" width="1" height="2" fill="#e8ff00" />
          <rect x="2" y="4" width="1" height="2" fill="#e8ff00" />
          <rect x="1" y="5" width="1" height="2" fill="#e8ff00" />
          <rect x="2" y="7" width="1" height="2" fill="#e8ff00" />
          <rect x="3" y="8" width="1" height="2" fill="#e8ff00" />
          <rect x="8" y="2" width="1" height="2" fill="#38ffd6" />
          <rect x="9" y="4" width="1" height="2" fill="#38ffd6" />
          <rect x="10" y="5" width="1" height="2" fill="#38ffd6" />
          <rect x="9" y="7" width="1" height="2" fill="#38ffd6" />
          <rect x="8" y="8" width="1" height="2" fill="#38ffd6" />
          <rect x="6" y="2" width="1" height="3" fill="#ff2e4c" />
          <rect x="5" y="5" width="1" height="5" fill="#ff2e4c" />
        </>
      )}

      {kind === "edu" && (
        <>
          <rect x="4" y="2" width="4" height="1" fill="#e8ff00" />
          <rect x="2" y="3" width="8" height="2" fill="#e8ff00" />
          <rect x="1" y="4" width="10" height="1" fill="#e8ff00" />
          <rect x="3" y="6" width="6" height="3" fill="#f4f6ff" />
          <rect x="10" y="5" width="1" height="5" fill="#ff2e4c" />
        </>
      )}

      {kind === "ux" && (
        <>
          <rect x="1" y="1" width="10" height="2" fill="#ff2e4c" />
          <rect x="1" y="3" width="1" height="8" fill="#f4f6ff" />
          <rect x="10" y="3" width="1" height="8" fill="#f4f6ff" />
          <rect x="1" y="10" width="10" height="1" fill="#f4f6ff" />
          <rect x="3" y="5" width="3" height="4" fill="#e8ff00" />
          <rect x="7" y="5" width="2" height="2" fill="#38ffd6" />
          <rect x="7" y="8" width="2" height="1" fill="#f4f6ff" />
        </>
      )}

      {kind === "design" && (
        <>
          <rect x="7" y="1" width="3" height="2" fill="#ff2e4c" />
          <rect x="6" y="3" width="3" height="2" fill="#e8ff00" />
          <rect x="4" y="5" width="3" height="2" fill="#e8ff00" />
          <rect x="2" y="7" width="3" height="2" fill="#f4f6ff" />
          <rect x="1" y="9" width="2" height="2" fill="#38ffd6" />
        </>
      )}

      {kind === "trophy" && (
        <>
          <rect x="3" y="1" width="6" height="5" fill="#e8ff00" />
          <rect x="1" y="2" width="2" height="2" fill="#e8ff00" />
          <rect x="9" y="2" width="2" height="2" fill="#e8ff00" />
          <rect x="4" y="6" width="4" height="2" fill="#e8ff00" />
          <rect x="5" y="8" width="2" height="2" fill="#ff2e4c" />
          <rect x="3" y="10" width="6" height="1" fill="#f4f6ff" />
        </>
      )}

      {kind === "bolt" && (
        <>
          <rect x="6" y="0" width="3" height="2" fill="#e8ff00" />
          <rect x="4" y="2" width="4" height="2" fill="#e8ff00" />
          <rect x="2" y="4" width="8" height="2" fill="#e8ff00" />
          <rect x="5" y="6" width="4" height="2" fill="#e8ff00" />
          <rect x="3" y="8" width="4" height="2" fill="#e8ff00" />
          <rect x="2" y="10" width="3" height="2" fill="#ff2e4c" />
        </>
      )}
    </svg>
  );
}

export function PixelCornerBrackets({
  color = "#e8ff00",
  size = 10,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <>
      <span
        aria-hidden="true"
        style={{ width: size, height: size, borderColor: color }}
        className="pointer-events-none absolute top-0 left-0 border-t-2 border-l-2"
      />
      <span
        aria-hidden="true"
        style={{ width: size, height: size, borderColor: color }}
        className="pointer-events-none absolute top-0 right-0 border-t-2 border-r-2"
      />
      <span
        aria-hidden="true"
        style={{ width: size, height: size, borderColor: color }}
        className="pointer-events-none absolute bottom-0 left-0 border-b-2 border-l-2"
      />
      <span
        aria-hidden="true"
        style={{ width: size, height: size, borderColor: color }}
        className="pointer-events-none absolute right-0 bottom-0 border-r-2 border-b-2"
      />
    </>
  );
}

/**
 * Retro Dark Pixel OS window chrome bar for cards & panels
 */
export function PixelWindowBar({
  title,
  tag,
  accent = "lime",
}: {
  title: string;
  tag?: string;
  accent?: "lime" | "crimson" | "cyan";
}) {
  const dotColor =
    accent === "crimson"
      ? "bg-[#ff2e4c]"
      : accent === "cyan"
        ? "bg-[#38ffd6]"
        : "bg-[#e8ff00]";

  return (
    <div className="flex items-center justify-between gap-3 border-b-2 border-white/15 bg-[#151828] px-3 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 bg-[#ff2e4c]" />
          <span className="h-2.5 w-2.5 bg-[#e8ff00]" />
          <span className="h-2.5 w-2.5 bg-[#38ffd6]" />
        </div>
        <span className="font-pixel truncate text-[10px] tracking-[0.14em] text-white/80 uppercase">
          {title}
        </span>
      </div>
      {tag && (
        <span className="font-pixel flex shrink-0 items-center gap-1.5 text-[10px] tracking-wider text-white/55 uppercase">
          <span className={`h-1.5 w-1.5 ${dotColor}`} />
          <span>{tag}</span>
        </span>
      )}
    </div>
  );
}

/**
 * Segmented RPG-style pixel stat bar
 */
export function PixelStatBar({
  label,
  value,
  color = "#e8ff00",
}: {
  label: string;
  value: number; // 0..100
  color?: string;
}) {
  const segments = 12;
  const filled = Math.round((value / 100) * segments);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between font-pixel text-[10px] tracking-wider uppercase">
        <span className="text-white/80">{label}</span>
        <span style={{ color }} className="tabular-nums">
          {value}%
        </span>
      </div>
      <div className="grid grid-cols-12 gap-1 bg-[#07070b] p-1 border border-white/15">
        {Array.from({ length: segments }).map((_, i) => (
          <span
            key={i}
            style={{
              backgroundColor: i < filled ? color : "rgba(255,255,255,0.07)",
            }}
            className="h-2.5 w-full"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Full-width stepped pixel dither transition bar between sections
 */
export function PixelDitherDivider({
  accent = "#e8ff00",
}: {
  accent?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative h-5 w-full overflow-hidden border-y-2 border-white/12 bg-[#07070b]"
    >
      <div
        className="h-full w-full opacity-35"
        style={{
          backgroundImage: `linear-gradient(45deg, ${accent} 25%, transparent 25%), linear-gradient(-45deg, ${accent} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${accent} 75%), linear-gradient(-45deg, transparent 75%, ${accent} 75%)`,
          backgroundSize: "8px 8px",
          backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0",
        }}
      />
    </div>
  );
}

import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "radial-gradient(circle at 80% 20%, rgba(232,255,0,0.16), #050505 55%, #000000 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.28em",
              color: "rgba(255,255,255,0.6)",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.role}
          </span>
          <span
            style={{
              fontSize: 16,
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "#e8ff00",
            }}
          >
            AVAILABLE FOR WORK
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 124,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 0.9,
              color: "#e8ff00",
              textTransform: "uppercase",
            }}
          >
            <span>{siteConfig.name}</span>
            <span style={{ color: "#ff2e2e" }}>.</span>
          </div>
          <p
            style={{
              fontSize: 28,
              color: "rgba(255,255,255,0.72)",
              margin: 0,
            }}
          >
            {siteConfig.headline}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: "24px",
            fontSize: 18,
            color: "rgba(255,255,255,0.5)",
          }}
        >
          <span>github.com/gbanuu16/portofolio-galih-banu</span>
          <span>2026 PORTFOLIO</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

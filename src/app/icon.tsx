import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          borderRadius: "16px",
          border: "2px solid rgba(255,255,255,0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: "-0.05em",
            color: "#e8ff00",
          }}
        >
          <span>GB</span>
          <span style={{ color: "#ff2e2e" }}>.</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

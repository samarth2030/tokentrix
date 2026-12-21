import { ImageResponse } from "next/og";

export const alt = "Tokentrix — AI and developer utilities";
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
          background: "#0A0A0B",
          color: "#ECECEE",
          padding: "64px",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 20% 20%, rgba(37,99,235,0.28), transparent 35%), radial-gradient(circle at 80% 30%, rgba(96,165,250,0.18), transparent 30%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            T
          </div>
          <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em" }}>Tokentrix</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, position: "relative", maxWidth: 920 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 700, letterSpacing: "-0.04em" }}>
            AI and developer utilities.
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.4, color: "#A1A1AA" }}>
            Count tokens, estimate costs, convert data, and generate common dev files — locally in your browser.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, color: "#A1A1AA", fontSize: 24, position: "relative" }}>
          <span>25 tools</span>
          <span style={{ color: "#3F3F46" }}>•</span>
          <span>No account</span>
          <span style={{ color: "#3F3F46" }}>•</span>
          <span>Client-side</span>
        </div>
      </div>
    ),
    size
  );
}

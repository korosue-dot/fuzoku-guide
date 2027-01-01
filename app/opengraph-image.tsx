import { ImageResponse } from "next/og";

export const alt = "Japan Adult Venue Guide for Foreigners";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: "80px",
          background: "#111111",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, color: "#e8b4b8", marginBottom: 24 }}>
          guide.rxr.jp · 18+
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.15 }}>
          Japan Adult Venue Guide for Foreigners
        </div>
        <div style={{ fontSize: 36, marginTop: 32, color: "#dddddd" }}>
          Which venues actually accept foreign customers?
        </div>
      </div>
    ),
    size,
  );
}

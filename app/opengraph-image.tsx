import { ImageResponse } from "next/og";
import { business } from "@/config/business";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Auto-generated share-card image built from BusinessConfig — no design
 * file to export or replace per client. Update the copy by changing
 * `businessName` / `tagline` / `city` in config/business.ts.
 */
export default function OpengraphImage() {
  const { primary, background, foreground } = business.brandColors;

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
          background: background ?? "#0c0b0a",
          color: foreground ?? "#f4f0e8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: primary,
            marginBottom: 24,
          }}
        >
          {business.city}, {business.state}
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 600, lineHeight: 1.05, maxWidth: 980 }}>
          {business.businessName}
        </div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 28, color: primary }}>{business.tagline}</div>
      </div>
    ),
    { ...size }
  );
}

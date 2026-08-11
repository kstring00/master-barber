import { ImageResponse } from "next/og";
import { business } from "@/config/business";
import { initials } from "@/lib/utils";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/**
 * The favicon is generated from the live business config, not a static
 * file — clone the repo, change `shortName` / `brandColors` in
 * config/business.ts, and the browser tab icon updates automatically.
 */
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
          background: business.brandColors.primary,
          color: business.brandColors.primaryForeground ?? "#171310",
          fontSize: 18,
          fontWeight: 600,
          borderRadius: 6,
        }}
      >
        {initials(business.shortName ?? business.businessName).slice(0, 2)}
      </div>
    ),
    { ...size }
  );
}

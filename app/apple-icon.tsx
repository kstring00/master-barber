import { ImageResponse } from "next/og";
import { business } from "@/config/business";
import { initials } from "@/lib/utils";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          fontSize: 84,
          fontWeight: 600,
        }}
      >
        {initials(business.shortName ?? business.businessName).slice(0, 2)}
      </div>
    ),
    { ...size }
  );
}

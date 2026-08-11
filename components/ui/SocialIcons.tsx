import type { SVGProps } from "react";

/**
 * lucide-react dropped third-party brand glyphs, so these three are hand-drawn
 * minimal outline icons — kept intentionally simple/generic rather than
 * pixel-accurate brand marks.
 */

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <path d="M14.5 8.5h2V5.2c-.35-.05-1.55-.2-2.96-.2-2.93 0-4.94 1.79-4.94 5.08V13H6v3.6h3.6V21h3.72v-4.4H16.6L17.2 13h-3.88v-2.55c0-1.04.28-1.75 1.78-1.75Z" strokeLinejoin="round" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} {...props}>
      <path
        d="M14 4v9.6a3.1 3.1 0 1 1-2.4-3.02M14 4c.4 2.2 2 3.8 4.2 4.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

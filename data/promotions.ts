import type { Promotion } from "@/types";

/**
 * Promotions are entirely data-driven — add, remove, or retire an offer
 * here and the Promotions section updates automatically. Leave `ctaUrl`
 * unset to fall back to the main booking link.
 */
export const promotions: Promotion[] = [
  {
    id: "first-visit",
    title: "First Visit: $10 Off",
    description: "New clients save $10 on any haircut service, first visit only.",
    badge: "New Clients",
    ctaLabel: "Claim Offer",
    featured: true,
  },
  {
    id: "student-tuesdays",
    title: "Student Tuesdays",
    description: "15% off haircuts every Tuesday with a valid student ID.",
    badge: "Every Tuesday",
    ctaLabel: "Book Tuesday",
  },
  {
    id: "combo-package",
    title: "Haircut + Beard Package",
    description: "Bundle a full haircut with a straight-razor beard sculpt and save $10.",
    badge: "Most Popular",
    ctaLabel: "Book the Combo",
    featured: true,
  },
  {
    id: "referral",
    title: "Referral Offer",
    description: "Refer a friend — you both get $10 off your next visit once they book.",
    badge: "Give $10, Get $10",
    ctaLabel: "Learn More",
  },
];

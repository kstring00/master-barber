import type { StaffMember } from "@/types";

/**
 * `photo` is optional — omit it and the card renders an initials placeholder
 * in the brand color instead of a broken image.
 * `bookingUrl` sends "Book with [Name]" straight to that barber's calendar
 * on the booking provider, when the provider supports per-staff links.
 * `serviceBookingUrls` optionally maps a Service id to a booking link that's
 * specific to *this barber doing that exact service* — the most specific
 * tier of the booking fallback chain.
 */
export const staff: StaffMember[] = [
  {
    id: "marcus",
    name: "Marcus Reyes",
    role: "Owner / Master Barber",
    shortBio:
      "Marcus opened Iron & Oak after a decade cutting in Denver's best shops. Fades and beard work are his focus — every cut starts with a conversation.",
    specialties: ["Fades", "Beard Work", "Designs"],
    yearsExperience: 12,
    instagramUrl: "https://instagram.com/marcus.cuts",
    featured: true,
  },
  {
    id: "andre",
    name: "Andre Coleman",
    role: "Senior Barber",
    shortBio:
      "Andre trained in classic barbering before specializing in modern texture. Ask him about a scissor cut if you've never had one.",
    specialties: ["Tapers", "Textured Cuts", "Scissor Work"],
    yearsExperience: 9,
    instagramUrl: "https://instagram.com/andre.barbers",
    featured: true,
  },
  {
    id: "jordan",
    name: "Jordan Park",
    role: "Barber",
    shortBio:
      "Jordan's clients come back for the detail work — sharp lines, clean necklines, and a laid-back chair.",
    specialties: ["Line-Ups", "Classic Cuts", "Kids"],
    yearsExperience: 5,
    instagramUrl: "https://instagram.com/jordanparkcuts",
    featured: true,
  },
  {
    id: "sam",
    name: "Sam Ibarra",
    role: "Barber",
    shortBio: "Sam brings an artist's eye to freehand designs and creative color work.",
    specialties: ["Designs", "Color", "Skin Fades"],
    yearsExperience: 4,
    instagramUrl: "https://instagram.com/samibarra.cuts",
    featured: false,
  },
];

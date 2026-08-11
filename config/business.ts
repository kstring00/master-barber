import type { BusinessConfig } from "@/types";

/**
 * ============================================================================
 *  THE ONE FILE MOST CLIENT CLONES NEED TO TOUCH FIRST.
 * ============================================================================
 * Every piece of business identity — name, contact info, hours, brand colors,
 * booking provider — lives here. Nothing below this file (components) should
 * ever hard-code a phone number, an address, or a booking URL.
 *
 * To customize for a new client:
 *   1. Replace every value below with the real business's information.
 *   2. Swap `bookingProvider` + `bookingUrl` for whatever platform they use.
 *   3. Set `previewMode: false` once the client has approved the site.
 *
 * Optional fields left `undefined` are hidden gracefully by the UI — you do
 * not need to delete unused sections, just leave the field out.
 */
export const business: BusinessConfig = {
  businessName: "Iron & Oak Barber Co.",
  shortName: "Iron & Oak",
  tagline: "Sharp cuts. No guesswork.",
  description:
    "A modern barbershop in the heart of LoHi, Denver — precision fades, classic cuts, and straight-razor beard work from barbers who take their time.",

  logo: undefined, // e.g. "/logo.svg" — omit to render the text wordmark

  phone: "(303) 555-0148",
  email: "hello@ironandoakbarber.com",

  address: "2148 W 32nd Ave",
  addressLine2: "Suite 3",
  city: "Denver",
  state: "CO",
  zip: "80211",

  hours: {
    monday: { open: "9:00 AM", close: "7:00 PM" },
    tuesday: { open: "9:00 AM", close: "7:00 PM" },
    wednesday: { open: "9:00 AM", close: "7:00 PM" },
    thursday: { open: "9:00 AM", close: "8:00 PM" },
    friday: { open: "9:00 AM", close: "8:00 PM" },
    saturday: { open: "8:00 AM", close: "5:00 PM" },
    // sunday omitted -> displays as "Closed"
  },

  brandColors: {
    primary: "#c39a4b",
    primaryForeground: "#171310",
    accent: "#8a5a37",
    background: "#0c0b0a",
    foreground: "#f4f0e8",
    surface: "#171512",
  },

  googleMapsUrl: "https://maps.google.com/?cid=0000000000000000000",
  googleRating: 4.9,
  googleReviewCount: 214,

  instagramUrl: "https://instagram.com/ironandoakbarber",
  facebookUrl: "https://facebook.com/ironandoakbarber",
  tiktokUrl: undefined,

  bookingProvider: "booksy",
  bookingUrl: "https://booksy.com/en-us/",

  walkInsWelcome: true,
  sameDayAppointments: true,
  parkingNotes: "Free street parking on 32nd Ave; small lot behind the building after 5pm.",
  yearsInBusiness: 8,
  clientsServed: "15,000+",

  previewMode: true,

  siteUrl: "https://www.ironandoakbarber.com",
  seoKeywords: [
    "barbershop",
    "barber shop",
    "haircuts",
    "skin fade",
    "beard trim",
    "Denver barber",
  ],
};

/**
 * Core content model for the master template.
 *
 * These types are intentionally generic (Service / StaffMember / GalleryItem,
 * not "Haircut" / "Barber") so the same data model can power a barbershop,
 * a salon, a nail studio, a lash studio, etc. Only the demo *content* in
 * /data is barbershop-specific — never the shapes here.
 */

export type BookingProvider =
  | "booksy"
  | "square"
  | "vagaro"
  | "fresha"
  | "calendly"
  | "acuity"
  | "other";

export type Weekday =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface DayHours {
  /** e.g. "9:00 AM" */
  open: string;
  /** e.g. "6:00 PM" */
  close: string;
}

/** Any day omitted from the map is treated as closed. */
export type WeekHours = Partial<Record<Weekday, DayHours>>;

export interface BrandColors {
  /** Primary brand color — buttons, links, accents. */
  primary: string;
  /** Text/icon color that reads cleanly on top of `primary`. */
  primaryForeground?: string;
  /** Secondary accent used sparingly (badges, highlights). */
  accent?: string;
  /** Base page background. */
  background?: string;
  /** Base page text color. */
  foreground?: string;
  /** Elevated surface color (cards, panels). */
  surface?: string;
}

export interface BusinessConfig {
  businessName: string;
  /** Short form used in tight UI (mobile header, favicon). Falls back to businessName. */
  shortName?: string;
  tagline: string;
  description: string;

  /** Path under /public, e.g. "/logo.svg". Omit to render a text wordmark. */
  logo?: string;

  phone?: string;
  email?: string;

  address?: string;
  addressLine2?: string;
  city: string;
  state: string;
  zip?: string;

  hours?: WeekHours;

  brandColors: BrandColors;

  googleMapsUrl?: string;
  googleRating?: number;
  googleReviewCount?: number;

  instagramUrl?: string;
  facebookUrl?: string;
  tiktokUrl?: string;

  bookingProvider: BookingProvider;
  /** Main business-level booking URL. Required — the ultimate fallback for every CTA. */
  bookingUrl: string;

  walkInsWelcome?: boolean;
  sameDayAppointments?: boolean;
  parkingNotes?: string;
  yearsInBusiness?: number;
  /** Free-form, e.g. "10,000+" — kept as a string so it can be display-formatted any way. */
  clientsServed?: string;

  /**
   * When true: adds noindex/nofollow, and the footer shows a subtle
   * "concept preview" note. Flip to false once the client approves the site.
   */
  previewMode?: boolean;

  /** Canonical production URL, used for metadata + JSON-LD. */
  siteUrl?: string;

  /** SEO keywords for <meta name="keywords">. Omit to fall back to just the business name + city. */
  seoKeywords?: string[];
}

export interface Bookable {
  /** Overrides the standard fallback chain when set. See lib/booking.ts. */
  bookingUrl?: string;
}

export interface Service extends Bookable {
  id: string;
  name: string;
  description?: string;
  /** Flat price in whole dollars. Use `startingPrice` instead for variable pricing. */
  price?: number;
  /** Use when price varies ("starting at"). Takes precedence over `price` for display. */
  startingPrice?: number;
  /** Minutes. */
  duration?: number;
  /** Path under /public. Omitted -> graceful placeholder art. */
  image?: string;
  category?: string;
  featured?: boolean;
}

export interface StaffMember extends Bookable {
  id: string;
  name: string;
  role?: string;
  /** Path under /public. Omitted -> graceful initials placeholder. */
  photo?: string;
  shortBio?: string;
  specialties?: string[];
  yearsExperience?: number;
  instagramUrl?: string;
  featured?: boolean;
  /**
   * Per-service booking overrides for this staff member, keyed by Service id.
   * This is the "staff + service specific" tier of the booking fallback chain.
   */
  serviceBookingUrls?: Record<string, string>;
}

export interface GalleryItem {
  id: string;
  /** Path under /public. */
  image?: string;
  alt: string;
  category?: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  author: string;
  /** 1-5 */
  rating: number;
  text: string;
  date?: string;
  source?: "google" | "yelp" | "facebook" | "other";
  themes?: string[];
}

export interface Promotion {
  id: string;
  title: string;
  description?: string;
  badge?: string;
  /** Free-form display string, e.g. "Ends August 31" */
  expiration?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  featured?: boolean;
}

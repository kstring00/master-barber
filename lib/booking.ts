import type { BookingProvider, BusinessConfig, Service, StaffMember } from "@/types";

interface GetBookingUrlArgs {
  business: BusinessConfig;
  service?: Service | null;
  staff?: StaffMember | null;
}

/**
 * The single source of truth for "where does this Book button go".
 *
 * No component should ever read a Booksy/Square/etc URL directly — every
 * booking CTA in the app must call this helper so swapping providers is a
 * one-file change in /config/business.ts.
 *
 * Fallback priority:
 *   1. exact staff + service URL   (staff.serviceBookingUrls[service.id])
 *   2. service-specific URL        (service.bookingUrl)
 *   3. staff-specific URL          (staff.bookingUrl)
 *   4. main business booking URL   (business.bookingUrl)
 */
export function getBookingUrl({ business, service, staff }: GetBookingUrlArgs): string {
  if (staff && service) {
    const exact = staff.serviceBookingUrls?.[service.id];
    if (exact) return exact;
  }

  if (service?.bookingUrl) return service.bookingUrl;
  if (staff?.bookingUrl) return staff.bookingUrl;

  return business.bookingUrl;
}

const PROVIDER_LABELS: Record<BookingProvider, string> = {
  booksy: "Booksy",
  square: "Square Appointments",
  vagaro: "Vagaro",
  fresha: "Fresha",
  calendly: "Calendly",
  acuity: "Acuity Scheduling",
  other: "our booking site",
};

export function getBookingProviderLabel(provider: BookingProvider): string {
  return PROVIDER_LABELS[provider] ?? PROVIDER_LABELS.other;
}

/** Booking links open in a new tab since they hand off to a third-party provider. */
export const bookingLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

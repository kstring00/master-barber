import type { BusinessConfig, Weekday } from "@/types";

const DAY_TO_SCHEMA: Record<Weekday, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

/**
 * Builds schema.org LocalBusiness (HairSalon) JSON-LD from BusinessConfig.
 * Generic on purpose — swap `@type` to "NailSalon" / "BeautySalon" / etc. if
 * this template is reused outside the barbershop vertical.
 */
export function buildLocalBusinessSchema(business: BusinessConfig) {
  const address = business.address
    ? {
        "@type": "PostalAddress",
        streetAddress: business.address,
        addressLocality: business.city,
        addressRegion: business.state,
        postalCode: business.zip,
        addressCountry: "US",
      }
    : undefined;

  const openingHoursSpecification = business.hours
    ? Object.entries(business.hours).map(([day, hours]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAY_TO_SCHEMA[day as Weekday],
        opens: hours.open,
        closes: hours.close,
      }))
    : undefined;

  const aggregateRating =
    business.googleRating && business.googleReviewCount
      ? {
          "@type": "AggregateRating",
          ratingValue: business.googleRating,
          reviewCount: business.googleReviewCount,
        }
      : undefined;

  const sameAs = [business.instagramUrl, business.facebookUrl, business.tiktokUrl].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: business.businessName,
    description: business.description,
    url: business.siteUrl,
    telephone: business.phone,
    email: business.email,
    address,
    openingHoursSpecification,
    aggregateRating,
    sameAs: sameAs.length > 0 ? sameAs : undefined,
    priceRange: "$$",
  };
}

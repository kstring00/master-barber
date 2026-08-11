import { MapPin, Navigation, Phone } from "lucide-react";
import type { BusinessConfig } from "@/types";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RatingStars } from "@/components/ui/RatingStars";
import { SmartImage } from "@/components/ui/SmartImage";
import { getBookingUrl, bookingLinkProps } from "@/lib/booking";
import { getDirectionsUrl, getTodayHoursLabel, initials, telHref } from "@/lib/utils";

interface HeroProps {
  business: BusinessConfig;
  /** Path under /public — omit to use editorial placeholder art. */
  heroImage?: string;
}

export function Hero({ business, heroImage }: HeroProps) {
  const bookingUrl = getBookingUrl({ business });
  const directionsUrl = getDirectionsUrl(business);
  const todayHours = getTodayHoursLabel(business.hours);

  const secondaryCta = directionsUrl
    ? { href: directionsUrl, label: "Get Directions", icon: <Navigation className="h-4 w-4" strokeWidth={1.75} /> }
    : business.phone
      ? { href: telHref(business.phone), label: "Call the Shop", icon: <Phone className="h-4 w-4" strokeWidth={1.75} /> }
      : null;

  const openLine = [business.walkInsWelcome ? "Walk-ins welcome" : null, todayHours]
    .filter(Boolean)
    .join(" · ");

  return (
    <section id="top" className="relative isolate flex min-h-[92svh] items-center overflow-hidden sm:min-h-[88vh]">
      <div className="absolute inset-0 -z-20">
        <SmartImage
          src={heroImage}
          alt={`Inside ${business.businessName}`}
          monogram={initials(business.shortName ?? business.businessName)}
          priority
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/75 to-background/25 sm:bg-gradient-to-r sm:from-background sm:via-background/85 sm:to-background/30" />

      <Container className="relative w-full py-16 sm:py-24">
        <div className="max-w-xl">
          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground/80">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" strokeWidth={1.75} />
              {business.city}, {business.state}
            </span>
            {business.googleRating ? (
              <span className="inline-flex items-center gap-1.5">
                <RatingStars rating={business.googleRating} />
                <span className="font-medium text-foreground">{business.googleRating.toFixed(1)}</span>
                {business.googleReviewCount ? (
                  <span className="text-foreground/60">({business.googleReviewCount})</span>
                ) : null}
              </span>
            ) : null}
          </div>

          <h1 className="text-balance font-display text-5xl leading-[0.98] text-foreground sm:text-6xl lg:text-7xl">
            {business.tagline}
          </h1>

          <p className="mt-5 max-w-md text-balance text-base leading-relaxed text-foreground/75 sm:text-lg">
            {business.description}
          </p>

          {openLine ? (
            <p className="mt-4 text-sm font-medium text-primary">{openLine}</p>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={bookingUrl} size="lg" {...bookingLinkProps}>
              Book Appointment
            </Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="outline" size="lg" icon={secondaryCta.icon}>
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}

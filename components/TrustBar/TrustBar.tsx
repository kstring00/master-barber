import type { ReactNode } from "react";
import { Award, Car, DoorOpen, Star, Users, Zap } from "lucide-react";
import type { BusinessConfig } from "@/types";
import { Container } from "@/components/ui/Container";

interface TrustBarProps {
  business: BusinessConfig;
}

interface TrustItem {
  icon: ReactNode;
  value: string;
  label: string;
}

/**
 * Every stat here is optional on BusinessConfig — whatever the client hasn't
 * filled in simply doesn't render, so a half-complete profile never leaves
 * an empty gap in the strip.
 */
function buildTrustItems(business: BusinessConfig): TrustItem[] {
  const items: TrustItem[] = [];

  if (business.googleRating) {
    items.push({
      icon: <Star className="h-5 w-5 fill-primary text-primary" strokeWidth={1.5} />,
      value: business.googleRating.toFixed(1),
      label: business.googleReviewCount
        ? `${business.googleReviewCount}+ Google Reviews`
        : "Google Rating",
    });
  }

  if (business.yearsInBusiness) {
    items.push({
      icon: <Award className="h-5 w-5 text-primary" strokeWidth={1.5} />,
      value: `${business.yearsInBusiness}+ Yrs`,
      label: "In Business",
    });
  }

  if (business.clientsServed) {
    items.push({
      icon: <Users className="h-5 w-5 text-primary" strokeWidth={1.5} />,
      value: business.clientsServed,
      label: "Clients Served",
    });
  }

  if (business.walkInsWelcome) {
    items.push({
      icon: <DoorOpen className="h-5 w-5 text-primary" strokeWidth={1.5} />,
      value: "Walk-Ins",
      label: "Always Welcome",
    });
  }

  if (business.sameDayAppointments) {
    items.push({
      icon: <Zap className="h-5 w-5 text-primary" strokeWidth={1.5} />,
      value: "Same-Day",
      label: "Appointments",
    });
  }

  if (business.parkingNotes) {
    items.push({
      icon: <Car className="h-5 w-5 text-primary" strokeWidth={1.5} />,
      value: "Parking",
      label: "Available Nearby",
    });
  }

  return items;
}

export function TrustBar({ business }: TrustBarProps) {
  const items = buildTrustItems(business);
  if (items.length === 0) return null;

  return (
    <section className="border-b border-surface-border bg-surface/60" aria-label="Why customers choose us">
      <Container>
        <ul className="flex snap-x snap-mandatory gap-x-8 gap-y-4 overflow-x-auto py-5 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:overflow-visible lg:flex lg:justify-between [&::-webkit-scrollbar]:hidden">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex shrink-0 snap-start items-center gap-3 sm:shrink"
            >
              {item.icon}
              <div className="leading-tight">
                <p className="font-display text-lg text-foreground">{item.value}</p>
                <p className="whitespace-nowrap text-xs text-muted">{item.label}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import { Car, Clock, DoorOpen, MapPin, Navigation, Phone } from "lucide-react";
import type { BusinessConfig } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  getCityStateZip,
  getDirectionsUrl,
  getFullAddress,
  getWeeklyHoursRows,
  telHref,
} from "@/lib/utils";
import { cn } from "@/lib/utils";

interface LocationProps {
  business: BusinessConfig;
}

export function Location({ business }: LocationProps) {
  const fullAddress = getFullAddress(business);
  const directionsUrl = getDirectionsUrl(business);
  const rows = getWeeklyHoursRows(business.hours);
  const hasHours = Boolean(business.hours && Object.keys(business.hours).length > 0);

  const mapQuery = fullAddress
    ? `${fullAddress}, ${getCityStateZip(business)}`
    : `${business.businessName}, ${getCityStateZip(business)}`;

  return (
    <section id="location" className="scroll-mt-16 bg-surface/30 py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Location" title="Find us" />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-6">
            {fullAddress ? (
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} />
                <div>
                  <p className="text-foreground">{fullAddress}</p>
                  <p className="text-muted">{getCityStateZip(business)}</p>
                </div>
              </div>
            ) : null}

            {business.phone ? (
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} />
                <a href={telHref(business.phone)} className="text-foreground underline-offset-4 hover:underline">
                  {business.phone}
                </a>
              </div>
            ) : null}

            {hasHours ? (
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} />
                <table className="w-full max-w-xs text-sm">
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.label} className={cn(row.isToday && "text-foreground")}>
                        <td className={cn("py-0.5 pr-4 text-muted", row.isToday && "font-semibold text-foreground")}>
                          {row.label}
                        </td>
                        <td className={cn("py-0.5 text-muted", row.isToday && "font-semibold text-foreground")}>
                          {row.hours}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {business.walkInsWelcome ? (
              <div className="flex items-center gap-3">
                <DoorOpen className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} />
                <p className="text-foreground">Walk-ins welcome — appointments given priority.</p>
              </div>
            ) : null}

            {business.parkingNotes ? (
              <div className="flex items-start gap-3">
                <Car className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} />
                <p className="text-muted">{business.parkingNotes}</p>
              </div>
            ) : null}

            {directionsUrl ? (
              <Button
                href={directionsUrl}
                size="lg"
                icon={<Navigation className="h-4 w-4" strokeWidth={1.75} />}
                className="mt-2 w-full sm:w-fit"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </Button>
            ) : null}
          </div>

          {fullAddress ? (
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-surface-border sm:aspect-video lg:aspect-auto lg:h-full">
              <iframe
                title={`Map showing ${business.businessName}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                className="h-full w-full grayscale-[40%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

import { ArrowUpRight, Clock } from "lucide-react";
import type { BusinessConfig, Service } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { getBookingUrl, bookingLinkProps } from "@/lib/booking";
import { formatDuration, formatServicePrice } from "@/lib/utils";

interface ServicesProps {
  business: BusinessConfig;
  services: Service[];
}

export function Services({ business, services }: ServicesProps) {
  if (services.length === 0) return null;

  return (
    <section id="services" className="scroll-mt-16 bg-background py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Every cut, priced up front"
          description="No surprises at the chair. Pick a starting point below — your barber will fine-tune it to you."
        />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const price = formatServicePrice(service);
            const duration = formatDuration(service.duration);
            const bookingUrl = getBookingUrl({ business, service });

            return (
              <li
                key={service.id}
                className="group relative flex flex-col rounded-2xl border border-surface-border bg-surface/40 p-6 transition-colors hover:border-surface-border-strong"
              >
                {service.featured ? (
                  <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-primary-foreground">
                    Popular
                  </span>
                ) : null}

                {service.category ? (
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                    {service.category}
                  </p>
                ) : null}

                <h3 className="mt-2 font-display text-xl text-foreground">{service.name}</h3>

                {service.description ? (
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>
                ) : (
                  <div className="flex-1" />
                )}

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-surface-border pt-4">
                  <div className="leading-tight">
                    {price ? <p className="font-display text-lg text-foreground">{price}</p> : null}
                    {duration ? (
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {duration}
                      </p>
                    ) : null}
                  </div>
                  <Button
                    href={bookingUrl}
                    variant="outline"
                    size="md"
                    icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />}
                    aria-label={`Book ${service.name}`}
                    {...bookingLinkProps}
                  >
                    Book
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

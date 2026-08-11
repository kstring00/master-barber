import { Tag } from "lucide-react";
import type { BusinessConfig, Promotion } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { getBookingUrl, bookingLinkProps } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface PromotionsProps {
  business: BusinessConfig;
  promotions: Promotion[];
}

export function Promotions({ business, promotions }: PromotionsProps) {
  if (promotions.length === 0) return null;

  return (
    <section id="offers" className="scroll-mt-16 bg-surface/30 py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Offers" title="Current promotions" />

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promotions.map((promo) => {
            const href = promo.ctaUrl ?? getBookingUrl({ business });
            return (
              <li
                key={promo.id}
                className={cn(
                  "flex flex-col rounded-2xl border p-6",
                  promo.featured
                    ? "border-primary/40 bg-primary/[0.06]"
                    : "border-surface-border bg-background"
                )}
              >
                {promo.badge ? (
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                    <Tag className="h-3 w-3" strokeWidth={2} />
                    {promo.badge}
                  </span>
                ) : null}

                <h3 className="mt-3 font-display text-xl text-foreground">{promo.title}</h3>

                {promo.description ? (
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{promo.description}</p>
                ) : (
                  <div className="flex-1" />
                )}

                {promo.expiration ? (
                  <p className="mt-3 text-xs uppercase tracking-wide text-muted">{promo.expiration}</p>
                ) : null}

                <Button
                  href={href}
                  variant={promo.featured ? "primary" : "outline"}
                  size="md"
                  fullWidth
                  className="mt-5"
                  {...bookingLinkProps}
                >
                  {promo.ctaLabel ?? "Book Now"}
                </Button>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

import type { BusinessConfig } from "@/types";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { getBookingUrl, bookingLinkProps } from "@/lib/booking";
import { telHref } from "@/lib/utils";

interface BookingCTAProps {
  business: BusinessConfig;
}

export function BookingCTA({ business }: BookingCTAProps) {
  const bookingUrl = getBookingUrl({ business });

  return (
    <section className="bg-primary py-16 text-primary-foreground sm:py-20">
      <Container className="flex flex-col items-center text-center">
        <h2 className="text-balance font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
          Ready for your next cut?
        </h2>
        <div className="mt-8">
          <Button
            href={bookingUrl}
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 bg-primary-foreground text-primary hover:border-primary-foreground/30 hover:bg-primary-foreground/90"
            {...bookingLinkProps}
          >
            Book Appointment
          </Button>
        </div>
        {business.phone ? (
          <p className="mt-6 text-sm text-primary-foreground/80">
            Not sure what to book?{" "}
            <a href={telHref(business.phone)} className="font-semibold underline underline-offset-4">
              Call us
            </a>
            .
          </p>
        ) : null}
      </Container>
    </section>
  );
}

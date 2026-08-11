import { CalendarClock, Handshake, ListChecks, UserRound } from "lucide-react";
import type { BusinessConfig } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { getBookingUrl, bookingLinkProps } from "@/lib/booking";

interface HowItWorksProps {
  business: BusinessConfig;
}

const steps = [
  { icon: ListChecks, title: "Pick your service", description: "Browse the menu and know the price before you go." },
  { icon: UserRound, title: "Choose your barber", description: "Book with whoever's work speaks to you." },
  { icon: CalendarClock, title: "Book your time", description: "Grab an open slot in a couple of taps." },
  { icon: Handshake, title: "Show up", description: "Walk in, sit down, walk out looking sharp." },
];

export function HowItWorks({ business }: HowItWorksProps) {
  const bookingUrl = getBookingUrl({ business });

  return (
    <section className="bg-surface/30 py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="First Visit" title="Booking is simple" align="center" />

        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => (
            <li key={step.title} className="relative flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
              </div>
              <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Step {i + 1}
              </span>
              <h3 className="mt-1 font-display text-lg text-foreground">{step.title}</h3>
              <p className="mt-1 max-w-[16rem] text-sm text-muted">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <Button href={bookingUrl} size="lg" {...bookingLinkProps}>
            Book Appointment
          </Button>
        </div>
      </Container>
    </section>
  );
}

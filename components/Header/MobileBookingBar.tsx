import { Phone } from "lucide-react";
import type { BusinessConfig } from "@/types";
import { Button } from "@/components/ui/Button";
import { getBookingUrl, bookingLinkProps } from "@/lib/booking";
import { telHref } from "@/lib/utils";

interface MobileBookingBarProps {
  business: BusinessConfig;
}

/**
 * Persistent thumb-reach booking bar for phones — the whole reason a mobile
 * visitor never has to hunt for the CTA. Hidden at md+ where the header CTA
 * is already always visible.
 */
export function MobileBookingBar({ business }: MobileBookingBarProps) {
  const bookingUrl = getBookingUrl({ business });

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-surface-border bg-background/95 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-3 backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5">
        {business.phone ? (
          <Button
            href={telHref(business.phone)}
            variant="outline"
            size="lg"
            className="shrink-0"
            aria-label={`Call ${business.businessName}`}
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
          </Button>
        ) : null}
        <Button href={bookingUrl} size="lg" fullWidth {...bookingLinkProps}>
          Book Appointment
        </Button>
      </div>
    </div>
  );
}

import type { BusinessConfig } from "@/types";
import { Container } from "@/components/ui/Container";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/ui/SocialIcons";
import { getBookingUrl, bookingLinkProps, getBookingProviderLabel } from "@/lib/booking";
import { getCityStateZip, getFullAddress, getWeeklyHoursRows, telHref } from "@/lib/utils";
import { navLinks } from "@/lib/nav";

interface FooterProps {
  business: BusinessConfig;
}

export function Footer({ business }: FooterProps) {
  const bookingUrl = getBookingUrl({ business });
  const fullAddress = getFullAddress(business);
  const hoursRows = getWeeklyHoursRows(business.hours, true);
  const hasHours = Boolean(business.hours && Object.keys(business.hours).length > 0);

  const socials = [
    business.instagramUrl ? { href: business.instagramUrl, label: "Instagram", Icon: InstagramIcon } : null,
    business.facebookUrl ? { href: business.facebookUrl, label: "Facebook", Icon: FacebookIcon } : null,
    business.tiktokUrl ? { href: business.tiktokUrl, label: "TikTok", Icon: TikTokIcon } : null,
  ].filter((s): s is { href: string; label: string; Icon: typeof InstagramIcon } => Boolean(s));

  return (
    <footer className="border-t border-surface-border bg-background pb-24 pt-14 md:pb-14">
      <Container>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl text-foreground">{business.businessName}</p>
            {business.description ? (
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{business.description}</p>
            ) : null}
            {socials.length > 0 ? (
              <div className="mt-5 flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-surface-border text-foreground/70 transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground/60">Explore</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={bookingUrl} {...bookingLinkProps} className="text-sm text-muted transition-colors hover:text-foreground">
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground/60">Contact</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-muted">
              {business.phone ? (
                <li>
                  <a href={telHref(business.phone)} className="transition-colors hover:text-foreground">
                    {business.phone}
                  </a>
                </li>
              ) : null}
              {business.email ? (
                <li>
                  <a href={`mailto:${business.email}`} className="transition-colors hover:text-foreground">
                    {business.email}
                  </a>
                </li>
              ) : null}
              {fullAddress ? (
                <li>
                  {fullAddress}, {getCityStateZip(business)}
                </li>
              ) : null}
            </ul>
          </div>

          {hasHours ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground/60">Hours</p>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-muted">
                {hoursRows.map((row) => (
                  <li key={row.label} className="flex justify-between gap-4">
                    <span>{row.label}</span>
                    <span>{row.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-surface-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {business.businessName}. All rights reserved.
          </p>
          <p>Booking powered by {getBookingProviderLabel(business.bookingProvider)}.</p>
        </div>

        {business.previewMode ? (
          <p className="mt-4 text-center text-[0.7rem] text-muted/70 sm:text-left">
            This is a concept preview built to demonstrate a possible website — not the business&apos;s live site.
          </p>
        ) : null}
      </Container>
    </footer>
  );
}

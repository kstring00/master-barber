"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import type { BusinessConfig } from "@/types";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { getBookingUrl, bookingLinkProps } from "@/lib/booking";
import { telHref } from "@/lib/utils";
import { navLinks } from "@/lib/nav";

interface HeaderProps {
  business: BusinessConfig;
}

export function Header({ business }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const bookingUrl = getBookingUrl({ business });

  // Close the mobile menu automatically if the viewport grows past mobile.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between sm:h-18">
        <a
          href="#top"
          className="font-display text-xl tracking-tight text-foreground sm:text-2xl"
        >
          {business.shortName ?? business.businessName}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {business.phone ? (
            <a
              href={telHref(business.phone)}
              className="flex items-center gap-1.5 text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
              aria-label={`Call ${business.businessName}`}
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              {business.phone}
            </a>
          ) : null}
          <Button href={bookingUrl} size="md" {...bookingLinkProps}>
            Book Appointment
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open ? (
        <div
          id="mobile-menu"
          className="animate-fade-up border-t border-surface-border bg-background md:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-medium text-foreground/85 transition-colors hover:bg-surface hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-surface-border pt-4">
              {business.phone ? (
                <Button href={telHref(business.phone)} variant="outline" size="lg">
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                  Call {business.phone}
                </Button>
              ) : null}
              <Button href={bookingUrl} size="lg" {...bookingLinkProps}>
                Book Appointment
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

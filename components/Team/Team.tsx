import Image from "next/image";
import type { BusinessConfig, StaffMember } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { InitialsAvatar } from "@/components/ui/InitialsAvatar";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { getBookingUrl, bookingLinkProps } from "@/lib/booking";

interface TeamProps {
  business: BusinessConfig;
  staff: StaffMember[];
}

export function Team({ business, staff }: TeamProps) {
  if (staff.length === 0) return null;

  const ordered = [...staff].sort((a, b) => Number(b.featured) - Number(a.featured));
  const firstName = (name: string) => name.split(" ")[0];

  return (
    <section id="barbers" className="scroll-mt-16 bg-surface/30 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Meet the Team"
          title="Barbers worth booking by name"
          description="Every chair here is run by someone who takes real pride in the details. Pick a barber, not just a time slot."
        />

        <ul className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {ordered.map((member) => {
            const bookingUrl = getBookingUrl({ business, staff: member });
            return (
              <li key={member.id} className="flex flex-col">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-surface-border">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                      className="object-cover"
                    />
                  ) : (
                    <InitialsAvatar name={member.name} className="rounded-none border-0" />
                  )}
                </div>

                <div className="mt-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl text-foreground">{member.name}</h3>
                      {member.role ? <p className="text-sm text-primary">{member.role}</p> : null}
                    </div>
                    {member.instagramUrl ? (
                      <a
                        href={member.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on Instagram`}
                        className="mt-1 shrink-0 text-foreground/60 transition-colors hover:text-primary"
                      >
                        <InstagramIcon className="h-[18px] w-[18px]" />
                      </a>
                    ) : null}
                  </div>

                  {member.specialties && member.specialties.length > 0 ? (
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {member.specialties.join(" · ")}
                    </p>
                  ) : null}

                  <Button
                    href={bookingUrl}
                    variant="outline"
                    size="md"
                    fullWidth
                    className="mt-4"
                    {...bookingLinkProps}
                  >
                    Book with {firstName(member.name)}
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

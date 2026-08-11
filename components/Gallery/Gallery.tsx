"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import type { BusinessConfig, GalleryItem } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { Button } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/ui/SocialIcons";
import { cn } from "@/lib/utils";

interface GalleryProps {
  business: BusinessConfig;
  gallery: GalleryItem[];
  categories: string[];
}

export function Gallery({ business, gallery, categories }: GalleryProps) {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? gallery : gallery.filter((item) => item.category === active)),
    [active, gallery]
  );

  if (gallery.length === 0) return null;

  return (
    <section id="gallery" className="scroll-mt-16 bg-background py-16 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Recent Work"
            title="See it before you sit down"
            description="A running look at fresh cuts from the chair — real work, not stock photography."
          />
          {business.instagramUrl ? (
            <Button
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="md"
              icon={<InstagramIcon className="h-4 w-4" />}
              className="shrink-0"
            >
              Follow on Instagram
            </Button>
          ) : null}
        </div>

        {categories.length > 2 ? (
          <div className="mt-8 flex snap-x gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={cn(
                  "shrink-0 snap-start rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  active === category
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-surface-border text-foreground/70 hover:border-surface-border-strong hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        ) : null}

        <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {filtered.map((item) => (
            <li
              key={item.id}
              className="relative aspect-square overflow-hidden rounded-xl border border-surface-border"
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <PlaceholderArt
                  monogram={item.category?.[0]}
                  label={item.category}
                  className="h-full w-full rounded-none border-0"
                />
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

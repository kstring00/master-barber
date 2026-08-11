import { Quote } from "lucide-react";
import type { BusinessConfig, Review } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RatingStars } from "@/components/ui/RatingStars";
import { Button } from "@/components/ui/Button";

interface ReviewsProps {
  business: BusinessConfig;
  reviews: Review[];
  themes: string[];
}

export function Reviews({ business, reviews, themes }: ReviewsProps) {
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="scroll-mt-16 bg-background py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Reviews"
            title="What clients say"
            description="We let the work speak for itself — here's a sample of recent Google reviews."
          />

          {business.googleRating ? (
            <div className="shrink-0 rounded-2xl border border-surface-border bg-surface/40 px-6 py-4 text-center sm:text-left">
              <p className="font-display text-4xl text-foreground">{business.googleRating.toFixed(1)}</p>
              <RatingStars rating={business.googleRating} className="mt-1 justify-center sm:justify-start" />
              {business.googleReviewCount ? (
                <p className="mt-1 text-xs text-muted">{business.googleReviewCount} Google reviews</p>
              ) : null}
            </div>
          ) : null}
        </div>

        {themes.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-2">
            {themes.map((theme) => (
              <span
                key={theme}
                className="rounded-full border border-surface-border px-3 py-1.5 text-xs font-medium text-foreground/70"
              >
                {theme}
              </span>
            ))}
          </div>
        ) : null}

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="flex flex-col rounded-2xl border border-surface-border bg-surface/40 p-6"
            >
              <Quote className="h-5 w-5 text-primary/50" strokeWidth={2} aria-hidden="true" />
              <RatingStars rating={review.rating} className="mt-3" />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">&ldquo;{review.text}&rdquo;</p>
              <div className="mt-4 flex items-center justify-between border-t border-surface-border pt-3 text-xs text-muted">
                <span className="font-medium text-foreground/80">{review.author}</span>
                {review.date ? <span>{review.date}</span> : null}
              </div>
            </li>
          ))}
        </ul>

        {business.googleMapsUrl ? (
          <div className="mt-10 text-center">
            <Button href={business.googleMapsUrl} variant="outline" size="md" target="_blank" rel="noopener noreferrer">
              Read More Reviews on Google
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}

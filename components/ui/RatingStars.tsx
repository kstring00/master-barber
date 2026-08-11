import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  className?: string;
  starClassName?: string;
}

export function RatingStars({ rating, className, starClassName }: RatingStarsProps) {
  const rounded = Math.round(rating * 2) / 2;
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => {
        const fillLevel = rounded - i;
        const filled = fillLevel >= 1;
        const half = fillLevel === 0.5;
        return (
          <span key={i} className="relative">
            <Star className={cn("h-4 w-4 text-primary/25", starClassName)} strokeWidth={1.5} />
            {(filled || half) && (
              <Star
                className={cn(
                  "absolute inset-0 h-4 w-4 fill-primary text-primary",
                  half && "[clip-path:inset(0_50%_0_0)]",
                  starClassName
                )}
                strokeWidth={1.5}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

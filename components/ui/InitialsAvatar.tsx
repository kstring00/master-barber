import { initials } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface InitialsAvatarProps {
  name: string;
  className?: string;
}

/** Graceful fallback for a staff photo that hasn't been added yet — never a broken image. */
export function InitialsAvatar({ name, className }: InitialsAvatarProps) {
  return (
    <div
      className={cn(
        "flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-surface-border bg-gradient-to-br from-surface via-surface to-background",
        className
      )}
      role="img"
      aria-label={`Portrait of ${name} unavailable`}
    >
      <span className="font-display text-4xl text-primary/70 sm:text-5xl">{initials(name)}</span>
    </div>
  );
}

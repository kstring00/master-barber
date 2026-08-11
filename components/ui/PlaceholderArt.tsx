import { cn } from "@/lib/utils";

interface PlaceholderArtProps {
  /** Big faint letter/mark — typically the business monogram or a category initial. */
  monogram?: string;
  /** Small uppercase caption pinned to the bottom-left, e.g. a gallery category. */
  label?: string;
  className?: string;
}

/**
 * Editorial-feeling placeholder used anywhere a real photo hasn't been added
 * yet (hero, gallery, service cards). Deliberately not a generic gray box or
 * a broken-image icon — a tone-on-tone gradient + monogram that still reads
 * as an intentional, premium layout so a clone looks finished before the
 * client's real photography is dropped in.
 */
export function PlaceholderArt({ monogram, label, className }: PlaceholderArtProps) {
  return (
    <div
      className={cn(
        "bg-grain relative flex items-center justify-center overflow-hidden rounded-2xl border border-surface-border-strong bg-gradient-to-br from-surface via-background to-surface",
        className
      )}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, var(--foreground) 0px, var(--foreground) 1px, transparent 1px, transparent 14px)",
        }}
      />
      <div
        className="pointer-events-none absolute -inset-1/4 opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in srgb, var(--primary) 35%, transparent), transparent 70%)",
        }}
      />
      {monogram ? (
        <span className="font-display text-[3.5rem] leading-none text-primary/25 sm:text-[5rem]">
          {monogram}
        </span>
      ) : null}
      {label ? (
        <span className="absolute bottom-3 left-3 rounded-full border border-surface-border-strong bg-background/60 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-foreground/70 backdrop-blur">
          {label}
        </span>
      ) : null}
    </div>
  );
}

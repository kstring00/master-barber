import Image from "next/image";
import { PlaceholderArt } from "@/components/ui/PlaceholderArt";
import { cn } from "@/lib/utils";

interface SmartImageProps {
  src?: string;
  alt: string;
  monogram?: string;
  label?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders a real photo when `src` is provided; otherwise renders graceful
 * placeholder art. This is the single place that decides "do we have a real
 * image yet" so every section stays visually finished before a client's
 * photography is dropped in under /public.
 */
export function SmartImage({ src, alt, monogram, label, className, sizes, priority }: SmartImageProps) {
  if (!src) {
    return (
      <PlaceholderArt monogram={monogram} label={label} className={cn("absolute inset-0 rounded-none border-0", className)} />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes ?? "100vw"}
      className={cn("object-cover", className)}
    />
  );
}

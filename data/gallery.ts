import type { GalleryItem } from "@/types";

/**
 * Recent-work gallery. This is the first thing to replace during client
 * customization — swap `image` for a real photo path under /public/images/gallery/
 * (drop the file, no code changes needed). Items with no `image` render
 * category-appropriate placeholder art instead of a broken image.
 */
export const gallery: GalleryItem[] = [
  { id: "g1", alt: "Tight skin fade with a sharp part", category: "Fades", featured: true },
  { id: "g2", alt: "Mid taper with textured top", category: "Tapers" },
  { id: "g3", alt: "Full beard sculpt and line-up", category: "Beards", featured: true },
  { id: "g4", alt: "Freehand line design on a low fade", category: "Designs" },
  { id: "g5", alt: "Before and after client transformation", category: "Before / After" },
  { id: "g6", alt: "Kids cut with clean fade", category: "Kids" },
  { id: "g7", alt: "Classic scissor cut, side part", category: "Fades" },
  { id: "g8", alt: "High fade with curly top", category: "Tapers" },
  { id: "g9", alt: "Straight razor beard line-up", category: "Beards" },
];

export const galleryCategories = [
  "All",
  ...Array.from(new Set(gallery.map((item) => item.category).filter(Boolean))),
] as string[];

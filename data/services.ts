import type { Service } from "@/types";

/**
 * Services shown before the customer ever reaches the booking provider.
 * `price` for flat pricing, `startingPrice` for "from $X" variable pricing.
 * `image` is optional — omit it and the card renders tasteful placeholder art.
 * `bookingUrl` overrides the default fallback chain for this one service —
 * leave it out to fall back to the staff or business booking link.
 */
export const services: Service[] = [
  {
    id: "classic-haircut",
    name: "Classic Haircut",
    description: "A precision cut tailored to your face shape, finished with a hot towel.",
    price: 40,
    duration: 40,
    category: "Haircuts",
    featured: true,
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    description: "Razor-sharp fade blended to skin, as tight or gradual as you like.",
    price: 45,
    duration: 45,
    category: "Haircuts",
    featured: true,
  },
  {
    id: "haircut-beard",
    name: "Haircut + Beard",
    description: "Our signature combo — full haircut with a straight-razor beard sculpt.",
    startingPrice: 65,
    duration: 65,
    category: "Combos",
    featured: true,
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    description: "Shape, line-up, and hot towel finish to keep your beard sharp between cuts.",
    price: 25,
    duration: 20,
    category: "Beard",
  },
  {
    id: "kids-cut",
    name: "Kids Cut",
    description: "Patient, easygoing cuts for clients 12 and under.",
    price: 30,
    duration: 30,
    category: "Kids",
  },
  {
    id: "design-line-work",
    name: "Design / Line Work",
    description: "Custom parts, patterns, or line art added to any haircut.",
    startingPrice: 15,
    duration: 20,
    category: "Add-ons",
  },
];

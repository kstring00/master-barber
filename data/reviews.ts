import type { Review } from "@/types";

/**
 * Demo review content, structured to mirror what you'd paste in from real
 * Google reviews during client customization. `themes` power the small
 * "what people mention" chips above the review grid.
 */
export const reviews: Review[] = [
  {
    id: "r1",
    author: "Daniel M.",
    rating: 5,
    text: "Best fade I've had in Denver, hands down. Marcus takes his time and it shows. Booked again before I even left the chair.",
    date: "3 weeks ago",
    source: "google",
    themes: ["Clean fades"],
  },
  {
    id: "r2",
    author: "Priya S.",
    rating: 5,
    text: "Brought my son in for his first real haircut and Jordan was so patient with him. We'll be regulars.",
    date: "1 month ago",
    source: "google",
    themes: ["Great with kids", "Friendly barbers"],
  },
  {
    id: "r3",
    author: "Chris T.",
    rating: 5,
    text: "Booked online, showed up, was in the chair within five minutes. No wasted time and the cut was perfect.",
    date: "1 month ago",
    source: "google",
    themes: ["On-time appointments"],
  },
  {
    id: "r4",
    author: "Malik W.",
    rating: 5,
    text: "Andre's scissor work is next level. First time getting a cut without a clipper guard in years and it turned out great.",
    date: "2 months ago",
    source: "google",
    themes: ["Clean fades"],
  },
  {
    id: "r5",
    author: "Sarah K.",
    rating: 5,
    text: "Walked in on a Saturday without an appointment and they still got me in. Everyone in the shop is easy to talk to.",
    date: "2 months ago",
    source: "google",
    themes: ["Friendly barbers"],
  },
  {
    id: "r6",
    author: "Tyler B.",
    rating: 4,
    text: "Great beard trim, clean lines. A little bit of a wait on a Friday evening but worth it.",
    date: "3 months ago",
    source: "google",
    themes: ["On-time appointments"],
  },
];

export const reviewThemes = Array.from(
  new Set(reviews.flatMap((review) => review.themes ?? []))
);

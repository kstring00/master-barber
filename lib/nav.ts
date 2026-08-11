export interface NavLink {
  label: string;
  href: string;
}

/** Shared between the desktop header nav and the mobile menu — one list to edit. */
export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Barbers", href: "#barbers" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

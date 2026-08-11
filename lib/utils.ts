import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { BusinessConfig, WeekHours, Weekday } from "@/types";

/** clsx + tailwind-merge so a caller's className (e.g. rounded-none) can reliably override a component's defaults (rounded-2xl). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number): string {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}

/** Renders a service's price, preferring startingPrice, falling back gracefully. */
export function formatServicePrice(service: {
  price?: number;
  startingPrice?: number;
}): string | null {
  if (typeof service.startingPrice === "number") return `From ${formatPrice(service.startingPrice)}`;
  if (typeof service.price === "number") return formatPrice(service.price);
  return null;
}

export function formatDuration(minutes?: number): string | null {
  if (!minutes) return null;
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} hr` : `${hours} hr ${rest} min`;
}

/** Digits-only href for tel: links; keeps the visible label human-formatted. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function mailtoHref(email: string): string {
  return `mailto:${email}`;
}

const WEEKDAY_ORDER: Weekday[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const WEEKDAY_LABEL: Record<Weekday, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

const WEEKDAY_SHORT: Record<Weekday, string> = {
  monday: "Mon",
  tuesday: "Tue",
  wednesday: "Wed",
  thursday: "Thu",
  friday: "Fri",
  saturday: "Sat",
  sunday: "Sun",
};

export interface HoursRow {
  label: string;
  hours: string;
  isToday: boolean;
}

/** Turns the sparse WeekHours map into an ordered Mon-Sun display list. Missing days read as "Closed". */
export function getWeeklyHoursRows(hours: WeekHours | undefined, short = false): HoursRow[] {
  const todayIndex = (new Date().getDay() + 6) % 7; // convert Sun=0 -> Mon=0 index
  return WEEKDAY_ORDER.map((day, i) => {
    const entry = hours?.[day];
    return {
      label: short ? WEEKDAY_SHORT[day] : WEEKDAY_LABEL[day],
      hours: entry ? `${entry.open} – ${entry.close}` : "Closed",
      isToday: i === todayIndex,
    };
  });
}

export function getTodayHoursLabel(hours: WeekHours | undefined): string | null {
  if (!hours) return null;
  const rows = getWeeklyHoursRows(hours);
  const today = rows.find((r) => r.isToday);
  if (!today) return null;
  return today.hours === "Closed" ? "Closed today" : `Open today ${today.hours}`;
}

/** Prefers an explicit Google Maps URL; otherwise builds a maps search link from the address. */
export function getDirectionsUrl(business: BusinessConfig): string | null {
  if (business.googleMapsUrl) return business.googleMapsUrl;
  if (!business.address) return null;
  const parts = [business.address, business.city, business.state, business.zip]
    .filter(Boolean)
    .join(", ");
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(parts)}`;
}

export function getFullAddress(business: BusinessConfig): string | null {
  if (!business.address) return null;
  return [business.address, business.addressLine2].filter(Boolean).join(", ");
}

export function getCityStateZip(business: BusinessConfig): string {
  return [business.city, [business.state, business.zip].filter(Boolean).join(" ")]
    .filter(Boolean)
    .join(", ");
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

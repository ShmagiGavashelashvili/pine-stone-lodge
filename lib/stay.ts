import type { Room, Stay } from "@/types";

/**
 * The Stay module: what makes a stay valid and what it costs.
 * Pure functions over ISO date strings (YYYY-MM-DD); the clock is always passed in.
 */

export const MIN_GUESTS = 1;

const DAY_MS = 24 * 60 * 60 * 1000;

export interface StayDraft {
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface StayErrors {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export type StayValidation = { ok: true; stay: Stay } | { ok: false; errors: StayErrors };

export interface StayQuote {
  nights: number;
  total: number;
  fits: boolean;
}

function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseISO(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function addDays(value: string, days: number): string {
  const date = parseISO(value);
  date.setDate(date.getDate() + days);
  return toISO(date);
}

function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.round((parseISO(checkOut).getTime() - parseISO(checkIn).getTime()) / DAY_MS);
}

/** Today's date in the visitor's time zone. The only impure function here. */
export function today(): string {
  return toISO(new Date());
}

/** The largest party any room can sleep. */
export function maxGuests(rooms: Room[]): number {
  return Math.max(...rooms.map((r) => r.maxGuests));
}

export function validate(
  draft: StayDraft,
  limits: { today: string; maxGuests: number },
): StayValidation {
  const errors: StayErrors = {};

  if (!draft.checkIn) errors.checkIn = "Choose a check-in date.";
  else if (draft.checkIn < limits.today) errors.checkIn = "Check-in can't be in the past.";

  if (!draft.checkOut) errors.checkOut = "Choose a check-out date.";
  else if (draft.checkIn && draft.checkOut <= draft.checkIn) {
    errors.checkOut = "Check-out must be after check-in.";
  }

  if (draft.guests < MIN_GUESTS || draft.guests > limits.maxGuests) {
    errors.guests = `Choose between ${MIN_GUESTS} and ${limits.maxGuests} guests.`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, stay: { checkIn: draft.checkIn, checkOut: draft.checkOut, guests: draft.guests } };
}

/** Earliest selectable check-out: the day after check-in (or tomorrow if none chosen). */
export function minCheckOut(checkIn: string, todayISO: string): string {
  return addDays(checkIn || todayISO, 1);
}

/** After check-in changes, drop a check-out that is no longer after it. */
export function nextCheckOut(checkIn: string, checkOut: string): string {
  return checkIn && checkOut && checkOut <= checkIn ? "" : checkOut;
}

export function quote(stay: Stay, room: Room): StayQuote {
  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  return { nights, total: nights * room.pricePerNight, fits: stay.guests <= room.maxGuests };
}

export function describeStay(stay: Stay): string {
  const short = (value: string) =>
    parseISO(value).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  const nights = nightsBetween(stay.checkIn, stay.checkOut);
  const plural = (n: number, noun: string) => `${n} ${noun}${n === 1 ? "" : "s"}`;
  return `${short(stay.checkIn)} – ${short(stay.checkOut)} · ${plural(nights, "night")} · ${plural(stay.guests, "guest")}`;
}

const DAY_MS = 24 * 60 * 60 * 1000;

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

export function todayISO(): string {
  return toISO(new Date());
}

export function addDaysISO(value: string, days: number): string {
  const date = parseISO(value);
  date.setDate(date.getDate() + days);
  return toISO(date);
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.round((parseISO(checkOut).getTime() - parseISO(checkIn).getTime()) / DAY_MS);
}

export function formatShort(value: string): string {
  return parseISO(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });
}

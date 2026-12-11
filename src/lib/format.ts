/** Small display helpers shared across pages. */

import { connection } from "next/server";

import type {
  BusynessLevel,
  DietaryOption,
  OpenHours,
  PriceLevel,
  Weekday,
} from "./types";

export const DIETARY_OPTIONS: { key: DietaryOption; label: string }[] = [
  { key: "vegetarian", label: "Vegetarian" },
  { key: "vegan", label: "Vegan" },
  { key: "halal", label: "Halal" },
  { key: "kosher", label: "Kosher" },
];

export const DIETARY_LABEL: Record<DietaryOption, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  halal: "Halal",
  kosher: "Kosher",
};

export const CAMPUS_TIME_ZONE = "America/Los_Angeles";

export const BUSYNESS_LEVELS: BusynessLevel[] = [
  "quiet",
  "moderate",
  "busy",
  "packed",
];

export const BUSYNESS_LABEL: Record<BusynessLevel, string> = {
  quiet: "Not busy",
  moderate: "Steady",
  busy: "Busy",
  packed: "Packed",
};

/** Tailwind classes per level. Kept here so badges stay consistent. */
export const BUSYNESS_CLASS: Record<BusynessLevel, string> = {
  quiet: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  moderate: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  busy: "bg-orange-500/20 text-orange-700 dark:text-orange-300",
  packed: "bg-red-500/15 text-red-700 dark:text-red-300",
};

export function priceLabel(level: PriceLevel): string {
  return "$".repeat(level);
}

export function formatPrice(dollars: number): string {
  return `$${dollars.toFixed(2)}`;
}

/** "14:30" -> "2:30 PM" */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12} ${period}` : `${hour12}:${String(m).padStart(2, "0")} ${period}`;
}

/** 14 -> "2 PM", for chart axes. */
export function formatHour(hour: number): string {
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}${period}`;
}

export const WEEKDAY_ORDER: Weekday[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
];

/**
 * Today's weekday on the campus clock (Pacific time), in the app's own
 * three-letter form, whatever timezone the server runs in.
 */
export function todayWeekday(now = new Date()): Weekday {
  return campusClock(now).day;
}

export function hoursForDay(
  hours: OpenHours[],
  day: Weekday,
): OpenHours | undefined {
  return hours.find((h) => h.day === day);
}

/**
 * Current weekday and minutes since midnight in SDSU's local time
 * (`America/Los_Angeles`), so a UTC deployment stays aligned with campus hours.
 */
export function campusClockParts(now = new Date()): {
  day: Weekday;
  minutes: number;
} {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CAMPUS_TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);

  const byType = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const day = WEEKDAY_ORDER.includes(byType.weekday as Weekday)
    ? (byType.weekday as Weekday)
    : todayWeekday(now);
  const hour = Number(byType.hour ?? 0) % 24;
  const minute = Number(byType.minute ?? 0);
  return { day, minutes: hour * 60 + minute };
}

export function isEateryOpenNow(
  hours: OpenHours[],
  now = new Date(),
): boolean {
  return isOpenAt(hours, now);
}

/** "9 AM – 8 PM" or "Closed" */
export function formatHoursRange(entry: OpenHours | undefined): string {
  if (!entry || entry.closed) return "Closed";
  return `${formatTime(entry.open)} – ${formatTime(entry.close)}`;
}

/** "14:30" -> 870 */
function minutesSinceMidnight(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** The weekday and minute of the day on the campus clock at `now`. */
export function campusClock(
  now: Date,
  timeZone = CAMPUS_TIME_ZONE,
): { day: Weekday; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  // en-US short weekdays ("Mon", "Tue", ...) match our own Weekday strings.
  const day = part("weekday") as Weekday;
  const hour = Number(part("hour")) % 24;
  return { day, minutes: hour * 60 + Number(part("minute")) };
}

/**
 * Whether a place is open at `now`, on campus time.
 *
 * Hours that close at or before they open (e.g. 18:00 to 02:00, or a close of
 * 00:00) run past midnight, so yesterday's late hours are checked too.
 */
export function isOpenAt(
  hours: OpenHours[],
  now: Date,
  timeZone = CAMPUS_TIME_ZONE,
): boolean {
  const { day, minutes } = campusClock(now, timeZone);

  const today = hoursForDay(hours, day);
  if (today && !today.closed) {
    const open = minutesSinceMidnight(today.open);
    const close = minutesSinceMidnight(today.close);
    if (close > open ? minutes >= open && minutes < close : minutes >= open) {
      return true;
    }
  }

  const yesterday = WEEKDAY_ORDER[(WEEKDAY_ORDER.indexOf(day) + 6) % 7];
  const lateNight = hoursForDay(hours, yesterday);
  if (lateNight && !lateNight.closed) {
    const open = minutesSinceMidnight(lateNight.open);
    const close = minutesSinceMidnight(lateNight.close);
    if (close <= open && minutes < close) return true;
  }

  return false;
}

/**
 * Converts an hour of the day in UTC (0-23) to the campus clock.
 *
 * Uses the UTC offset in effect at `now`, so an hour recorded on the other
 * side of a daylight-saving change can be off by one. Good enough for an
 * averaged busyness chart.
 */
export function utcHourToCampusHour(
  utcHour: number,
  now = new Date(),
  timeZone = CAMPUS_TIME_ZONE,
): number {
  const campusHour = Math.floor(campusClock(now, timeZone).minutes / 60);
  const offset = campusHour - now.getUTCHours();
  return (((utcHour + offset) % 24) + 24) % 24;
}

/** Rough "3h ago" style stamp. Good enough for a feed. */
export function timeAgo(iso: string, now = new Date()): string {
  const diffMs = now.getTime() - new Date(iso).getTime();
  const minutes = Math.round(diffMs / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? "yesterday" : `${days}d ago`;
}

/** Fixed-format date so the server and client render the same string. */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Marks the caller as request-time rendered, then returns today's weekday.
 *
 * Next's Cache Components will not prerender a clock read, and it is right not
 * to: wait times and "open today" are live data. Any page that shows the
 * current time must `await` something like this (or `connection()` directly)
 * before reading the clock.
 */
export async function requestTimeToday(): Promise<Weekday> {
  await connection();
  return todayWeekday();
}

/** Same idea, for pages that only need a `now` to diff against. */
export async function requestTimeNow(): Promise<Date> {
  await connection();
  return new Date();
}

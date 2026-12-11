/**
 * The data-access layer — the single seam between the UI and the backend.
 *
 * Reads that the team's Supabase functions cover (eatery cards, comments,
 * latest reports, busyness by hour/day, analytics overview) come from the
 * database via `rpc()` in `supabase.ts`. Everything the database does not
 * store yet (menus, deal details, per-day hours, the rating breakdown, emoji,
 * users and friends) still comes from `mock-data.ts`, merged in by eatery
 * name. Pages and components only ever see the shapes in `types.ts`.
 */

import { cache } from "react";
import {
  CURRENT_USER_ID,
  deals,
  eateries as mockEateries,
  friendActivity,
  users,
} from "./mock-data";
import {
  rpc,
  type CommentRow,
  type DayRow,
  type EateryCardRow,
  type HourRow,
  type LatestReportRow,
  type OverviewRow,
  type StatusRow,
} from "./supabase";
import type {
  BusynessLevel,
  Comment,
  DailyTraffic,
  Deal,
  Eatery,
  FriendActivity,
  PriceLevel,
  TrafficPoint,
  User,
  WaitReport,
  Weekday,
} from "./types";

/* ---------------------------------------------------------------- mapping */

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEKDAYS: Weekday[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** "Oggi's Pizza Express" -> "oggis-pizza-express" */
function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * The app's URL id for an eatery. Eateries we already had in the mock data
 * keep their old ids so existing links, deals and menus still line up; new
 * ones get an id built from their name.
 */
function eateryIdFor(name: string): string {
  return mockEateries.find((e) => e.name === name)?.id ?? slugify(name);
}

/** `live_busyness` text from `get_eatery_cards` -> our four levels. */
function busynessFromLabel(label: string | null): BusynessLevel {
  const l = (label ?? "").toLowerCase();
  if (l.startsWith("not") || l.includes("quiet")) return "quiet";
  if (l.includes("steady") || l.includes("moderate")) return "moderate";
  if (l.includes("pack") || l.includes("very")) return "packed";
  if (l.includes("busy")) return "busy";
  return "quiet";
}

/** Report busyness is stored as 1-4, least to most crowded. */
const BUSYNESS_TO_INT: Record<BusynessLevel, number> = {
  quiet: 1,
  moderate: 2,
  busy: 3,
  packed: 4,
};

function busynessFromInt(n: number): BusynessLevel {
  return (
    (Object.keys(BUSYNESS_TO_INT) as BusynessLevel[]).find(
      (k) => BUSYNESS_TO_INT[k] === n,
    ) ?? (n > 4 ? "packed" : "quiet")
  );
}

/** "$$" -> 2 */
function priceFromLabel(label: string): PriceLevel {
  return Math.min(3, Math.max(1, label.length)) as PriceLevel;
}

function daysAgoToIso(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * DAY_MS).toISOString();
}

function toEatery(row: EateryCardRow): Eatery {
  const mock = mockEateries.find((e) => e.name === row.eatery_name);
  const overall = Number(row.average_rating ?? 0);
  // The database has a single open/close time, so apply it to every day.
  const open = row.open_time.slice(0, 5);
  const close = row.close_time.slice(0, 5);

  return {
    id: eateryIdFor(row.eatery_name),
    name: row.eatery_name,
    location: row.location,
    cuisine: row.cuisine_type,
    blurb: row.description,
    priceLevel: priceFromLabel(row.pricyness),
    acceptsMealPlan: row.meal_plan_options,
    emoji: mock?.emoji ?? "🍴",
    hours: WEEKDAYS.map((day) => ({ day, open, close })),
    menu: mock?.menu ?? [],
    // Only the overall rating is in the database; the other four categories
    // are still sample data.
    ratings: mock
      ? { ...mock.ratings, overall }
      : {
          overall,
          affordability: overall,
          healthiness: overall,
          service: overall,
          speed: overall,
        },
    reviewCount: row.review_count,
    busyness: busynessFromLabel(row.live_busyness),
    waitMinutes: row.live_wait_time ?? 0,
  };
}

async function eateryNameFor(eateryId: string): Promise<string | undefined> {
  return (await getEatery(eateryId))?.name;
}

/* ---------------------------------------------------------------- eateries */

/** Cached per request, since several pages ask for it more than once. */
export const getEateries = cache(async (): Promise<Eatery[]> => {
  const rows = await rpc<EateryCardRow[]>("get_eatery_cards");
  return rows.map(toEatery);
});

export async function getEatery(id: string): Promise<Eatery | undefined> {
  return (await getEateries()).find((e) => e.id === id);
}

/* ------------------------------------------------------------------- deals */

export async function getDeals(): Promise<Deal[]> {
  return deals;
}

export async function getDealsForEatery(eateryId: string): Promise<Deal[]> {
  return deals.filter((d) => d.eateryId === eateryId);
}

/* ---------------------------------------------------------------- comments */

export async function getCommentsForEatery(
  eateryId: string,
): Promise<Comment[]> {
  const name = await eateryNameFor(eateryId);
  if (!name) return [];
  const rows = await rpc<CommentRow[]>("get_comments", {
    request_eatery: name,
  });
  return rows
    .map((row, i) => ({
      id: `${eateryId}-c-${i}`,
      eateryId,
      // The database does not return who wrote a comment.
      userId: "",
      body: row.text,
      rating: row.rating,
      createdAt: daysAgoToIso(row.days_ago),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/* ------------------------------------------------------------------- users */

export async function getCurrentUser(): Promise<User> {
  const me = users.find((u) => u.id === CURRENT_USER_ID);
  if (!me) throw new Error("No current user in seed data");
  return me;
}

export async function getUsers(): Promise<User[]> {
  return users;
}

export async function getUser(id: string): Promise<User | undefined> {
  return users.find((u) => u.id === id);
}

export async function getFriends(userId: string): Promise<User[]> {
  const user = users.find((u) => u.id === userId);
  if (!user) return [];
  return users.filter((u) => user.friendIds.includes(u.id));
}

/** Name substring search, excluding the searcher and anyone already a friend. */
export async function searchUsers(
  query: string,
  excludeUserId?: string,
): Promise<User[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const me = excludeUserId
    ? users.find((u) => u.id === excludeUserId)
    : undefined;
  return users.filter(
    (u) =>
      u.id !== excludeUserId &&
      !me?.friendIds.includes(u.id) &&
      u.name.toLowerCase().includes(q),
  );
}

/**
 * Placeholder for the recommendation server: people your friends are friends
 * with, ranked by how many of your friends they share. Real version should
 * also weigh overlapping eating history.
 */
export async function getSuggestedFriends(userId: string): Promise<User[]> {
  const me = users.find((u) => u.id === userId);
  if (!me) return [];

  const mutualCount = new Map<string, number>();
  for (const friendId of me.friendIds) {
    const friend = users.find((u) => u.id === friendId);
    for (const candidateId of friend?.friendIds ?? []) {
      if (candidateId === userId || me.friendIds.includes(candidateId)) continue;
      mutualCount.set(candidateId, (mutualCount.get(candidateId) ?? 0) + 1);
    }
  }

  // Nobody two hops away yet, so fall back to anyone not already connected.
  if (mutualCount.size === 0) {
    return users.filter(
      (u) => u.id !== userId && !me.friendIds.includes(u.id),
    );
  }

  return [...mutualCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => users.find((u) => u.id === id))
    .filter((u): u is User => Boolean(u));
}

/* --------------------------------------------------------------- activity */

export async function getFriendActivity(
  userId: string,
): Promise<FriendActivity[]> {
  const user = users.find((u) => u.id === userId);
  if (!user) return [];
  return friendActivity
    .filter((a) => user.friendIds.includes(a.userId))
    .sort((a, b) => b.at.localeCompare(a.at));
}

/* --------------------------------------------------------------- analytics */

export async function getRecentReports(limit = 10): Promise<WaitReport[]> {
  const [rows, eateries] = await Promise.all([
    rpc<LatestReportRow[]>("get_latest_reports"),
    getEateries(),
  ]);
  return rows.slice(0, limit).map((row, i) => ({
    id: `r-${i}`,
    eateryId:
      eateries.find((e) => e.name === row.eatery_name)?.id ??
      slugify(row.eatery_name),
    userId: "",
    userName: row.user_name,
    waitMinutes: row.wait_time,
    busyness: busynessFromInt(row.busyness),
    reportedAt: daysAgoToIso(row.days_ago),
  }));
}

/** Hours with no reports in between come back missing; show them as 0. */
export async function getHourlyTraffic(
  eateryId: string,
): Promise<TrafficPoint[]> {
  const name = await eateryNameFor(eateryId);
  if (!name) return [];
  const rows = await rpc<HourRow[]>("busyness_by_hour", {
    request_eatery: name,
  });
  if (rows.length === 0) return [];
  const byHour = new Map(rows.map((r) => [r.hour, r.percent]));
  const first = Math.min(...byHour.keys());
  const last = Math.max(...byHour.keys());
  const points: TrafficPoint[] = [];
  for (let hour = first; hour <= last; hour++) {
    points.push({ hour, level: byHour.get(hour) ?? 0 });
  }
  return points;
}

/** Day numbers are ISO weekdays: 1 = Monday ... 7 = Sunday (0 also = Sunday). */
export async function getWeeklyTraffic(
  eateryId: string,
): Promise<DailyTraffic[]> {
  const name = await eateryNameFor(eateryId);
  if (!name) return [];
  const rows = await rpc<DayRow[]>("busyness_by_day", {
    request_eatery: name,
  });
  if (rows.length === 0) return [];
  const byDay = new Map(rows.map((r) => [r.day === 0 ? 7 : r.day, r.percent]));
  return WEEKDAYS.map((day, i) => ({ day, level: byDay.get(i + 1) ?? 0 }));
}

export type Overview = {
  busiestHour: { hour: number; percent: number } | null;
  bestHour: { hour: number; percent: number } | null;
  liveWaitMinutes: number | null;
  reviewCount: number;
};

/** The three summary cards at the top of the Analytics page. */
export async function getOverview(eateryId: string): Promise<Overview> {
  const name = await eateryNameFor(eateryId);
  const empty = {
    busiestHour: null,
    bestHour: null,
    liveWaitMinutes: null,
    reviewCount: 0,
  };
  if (!name) return empty;
  const [row] = await rpc<OverviewRow[]>("get_overview", {
    request_eatery: name,
  });
  if (!row) return empty;
  return {
    busiestHour:
      row.busiest_hour === null
        ? null
        : { hour: row.busiest_hour, percent: row.highest_percent ?? 0 },
    bestHour:
      row.best_hour === null
        ? null
        : { hour: row.best_hour, percent: row.lowest_percent ?? 0 },
    liveWaitMinutes: row.live_wait,
    reviewCount: row.review_count,
  };
}

/* ----------------------------------------------------------- recommendations */

/**
 * Stub recommender: ranks eateries by rating, then penalizes a long wait.
 * Swap for the real recommendation server when it exists.
 */
export async function getRecommendedEateries(limit = 3): Promise<Eatery[]> {
  return [...(await getEateries())]
    .sort(
      (a, b) =>
        b.ratings.overall -
        b.waitMinutes / 20 -
        (a.ratings.overall - a.waitMinutes / 20),
    )
    .slice(0, limit);
}

/* ------------------------------------------------------------------ writes */

/**
 * Until real login exists, every write is made as the RedID in
 * `TEST_USER_REDID` (.env.local).
 */
function testUserRedId(): number {
  const redId = Number(process.env.TEST_USER_REDID);
  if (!process.env.TEST_USER_REDID || !Number.isInteger(redId)) {
    throw new Error(
      "TEST_USER_REDID is not set in .env.local, so there is no user to submit as.",
    );
  }
  return redId;
}

async function expectOk(fn: string, args: Record<string, unknown>) {
  const [row] = await rpc<StatusRow[]>(fn, args);
  if (!row?.status) throw new Error(`The database rejected ${fn}.`);
}

export async function submitWaitReport(input: {
  eateryId: string;
  waitMinutes: number;
  busyness: BusynessLevel;
}): Promise<void> {
  const name = await eateryNameFor(input.eateryId);
  if (!name) throw new Error(`Unknown eatery: ${input.eateryId}`);
  await expectOk("submit_report", {
    p_user_redid: testUserRedId(),
    p_eatery_name: name,
    p_busyness: BUSYNESS_TO_INT[input.busyness],
    p_wait_time: Math.round(input.waitMinutes),
  });
}

export async function submitComment(input: {
  eateryId: string;
  body: string;
  rating: number;
}): Promise<void> {
  const name = await eateryNameFor(input.eateryId);
  if (!name) throw new Error(`Unknown eatery: ${input.eateryId}`);
  await expectOk("submit_comment", {
    p_user_redid: testUserRedId(),
    p_eatery_name: name,
    p_text: input.body.slice(0, 512),
    p_rating: Math.round(input.rating),
  });
}

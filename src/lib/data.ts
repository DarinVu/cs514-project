/**
 * The data-access layer — the single seam between the UI and the backend.
 *
 * Every function here is `async` and returns plain serializable data, even
 * though it currently reads from `mock-data.ts` synchronously. That is
 * deliberate: when the database lands, these bodies get rewritten to hit it
 * and no page or component has to change.
 *
 * Writes (`submitWaitReport`, `submitComment`) currently no-op and return the
 * object they would have persisted, so forms can be built end-to-end now.
 */

import {
  CURRENT_USER_ID,
  comments,
  deals,
  eateries,
  friendActivity,
  hourlyTraffic,
  users,
  waitReports,
  weeklyTraffic,
} from "./mock-data";
import type {
  BusynessLevel,
  Comment,
  DailyTraffic,
  Deal,
  Eatery,
  FriendActivity,
  TrafficPoint,
  User,
  WaitReport,
} from "./types";

/* ---------------------------------------------------------------- eateries */

export async function getEateries(): Promise<Eatery[]> {
  return eateries;
}

export async function getEatery(id: string): Promise<Eatery | undefined> {
  return eateries.find((e) => e.id === id);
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
  return comments
    .filter((c) => c.eateryId === eateryId)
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
  return [...waitReports]
    .sort((a, b) => b.reportedAt.localeCompare(a.reportedAt))
    .slice(0, limit);
}

export async function getHourlyTraffic(
  eateryId: string,
): Promise<TrafficPoint[]> {
  return hourlyTraffic[eateryId] ?? [];
}

export async function getWeeklyTraffic(
  eateryId: string,
): Promise<DailyTraffic[]> {
  return weeklyTraffic[eateryId] ?? [];
}

/* ----------------------------------------------------------- recommendations */

/**
 * Stub recommender: ranks eateries by rating, then penalizes a long wait.
 * Swap for the real recommendation server when it exists.
 */
export async function getRecommendedEateries(limit = 3): Promise<Eatery[]> {
  return [...eateries]
    .sort(
      (a, b) =>
        b.ratings.overall -
        b.waitMinutes / 20 -
        (a.ratings.overall - a.waitMinutes / 20),
    )
    .slice(0, limit);
}

/* ------------------------------------------------------------------ writes */

/** No-op until the database exists. Returns what it *would* have written. */
export async function submitWaitReport(input: {
  eateryId: string;
  waitMinutes: number;
  busyness: BusynessLevel;
  userId?: string;
}): Promise<WaitReport> {
  return {
    id: `r-${Date.now()}`,
    eateryId: input.eateryId,
    userId: input.userId ?? CURRENT_USER_ID,
    waitMinutes: input.waitMinutes,
    busyness: input.busyness,
    reportedAt: new Date().toISOString(),
  };
}

/** No-op until the database exists. Returns what it *would* have written. */
export async function submitComment(input: {
  eateryId: string;
  body: string;
  rating: number;
  userId?: string;
}): Promise<Comment> {
  return {
    id: `c-${Date.now()}`,
    eateryId: input.eateryId,
    userId: input.userId ?? CURRENT_USER_ID,
    body: input.body,
    rating: input.rating,
    createdAt: new Date().toISOString(),
  };
}

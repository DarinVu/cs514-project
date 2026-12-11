/**
 * Domain types for the SDSU Food app.
 *
 * These are the contract between the UI and whatever backend ends up behind
 * `src/lib/data.ts`. If you are building the database, treat these as the
 * target shapes (or change them here first and let the UI follow).
 */

/** How packed a place feels right now. Ordered least -> most crowded. */
export type BusynessLevel = "quiet" | "moderate" | "busy" | "packed";

/** 1 = cheap, 3 = pricey. Rendered as $ / $$ / $$$. */
export type PriceLevel = 1 | 2 | 3;

/** Dietary accommodations offered by an eatery. */
export type DietaryOption = "vegetarian" | "vegan" | "halal" | "kosher";

export type Weekday =
  | "Mon"
  | "Tue"
  | "Wed"
  | "Thu"
  | "Fri"
  | "Sat"
  | "Sun";

/** Open/close in 24h "HH:MM". `closed` days have no hours. */
export type OpenHours = {
  day: Weekday;
  open: string;
  close: string;
  closed?: boolean;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  /** US dollars. */
  price: number;
  /** e.g. "vegan", "gluten-free", "popular" */
  tags: string[];
};

export type Deal = {
  id: string;
  eateryId: string;
  title: string;
  description: string;
  /** Days the deal runs. Empty means every day. */
  days: Weekday[];
  /** ISO date; omit for an ongoing deal. */
  expiresOn?: string;
};

/** The five classification ratings, each 0-5. */
export type Ratings = {
  overall: number;
  affordability: number;
  healthiness: number;
  service: number;
  speed: number;
};

export type Eatery = {
  id: string;
  name: string;
  /** Short building / area label, e.g. "Student Union, Level 2". */
  location: string;
  /** Campus latitude for the map view. */
  lat: number;
  /** Campus longitude for the map view. */
  lng: number;
  cuisine: string;
  blurb: string;
  priceLevel: PriceLevel;
  acceptsMealPlan: boolean;
  dietaryOptions: DietaryOption[];
  /** Stand-in for a real photo until we have images. */
  emoji: string;
  hours: OpenHours[];
  menu: MenuItem[];
  ratings: Ratings;
  reviewCount: number;
  /** Latest crowd-sourced snapshot. */
  busyness: BusynessLevel;
  /** Median reported wait, in minutes. */
  waitMinutes: number;
};

export type User = {
  id: string;
  name: string;
  /** SDSU RedID. Never render this publicly. */
  redId: string;
  emoji: string;
  friendIds: string[];
  favoriteEateryIds: string[];
};

export type Comment = {
  id: string;
  eateryId: string;
  userId: string;
  body: string;
  /** The star rating that came with the comment, 0-5. */
  rating: number;
  createdAt: string;
};

/** A user-submitted wait-time / busyness report. */
export type WaitReport = {
  id: string;
  eateryId: string;
  userId: string;
  /** Display name, when the backend gives one instead of a user id. */
  userName?: string;
  waitMinutes: number;
  busyness: BusynessLevel;
  reportedAt: string;
};

export type FriendActivityKind = "checkin" | "review" | "report";

export type FriendActivity = {
  id: string;
  userId: string;
  eateryId: string;
  kind: FriendActivityKind;
  detail: string;
  at: string;
};

/** One point in an hour-by-hour busyness curve. `level` is 0-100. */
export type TrafficPoint = {
  hour: number;
  level: number;
};

/** Average busyness for a single day of the week, 0-100. */
export type DailyTraffic = {
  day: Weekday;
  level: number;
};

/**
 * Thin client for the team's Supabase PL/pgSQL functions.
 *
 * Every function is exposed by PostgREST at `/rest/v1/rpc/<name>` and is
 * called with a POST whose JSON body holds its named arguments. See the
 * hand-off doc for the list of functions and the columns each one returns.
 *
 * Server-only: reads its config from non-public env vars, so import it from
 * Server Components, `data.ts` or Server Actions, never from a client file.
 */

export async function rpc<T>(
  fn: string,
  args: Record<string, unknown> = {},
): Promise<T> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY must be set (see .env.local)",
    );
  }

  const res = await fetch(`${url}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify(args),
    // Wait times are live; never serve a cached copy.
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Supabase ${fn} failed (${res.status}): ${await res.text()}`);
  }
  return (await res.json()) as T;
}

/* Row shapes, exactly as the SQL functions return them. */

export type EateryCardRow = {
  eatery_name: string;
  location: string;
  description: string;
  live_wait_time: number | null;
  live_busyness: string | null;
  average_rating: number | null;
  review_count: number;
  pricyness: string;
  cuisine_type: string;
  /** Today's hours; both null when the place is closed today. */
  open_time: string | null;
  close_time: string | null;
  meal_plan_options: boolean;
  num_deals: number;
};

export type OverviewRow = {
  busiest_hour: number | null;
  highest_percent: number | null;
  best_hour: number | null;
  lowest_percent: number | null;
  live_wait: number | null;
  review_count: number;
};

export type LatestReportRow = {
  eatery_name: string;
  busyness: number;
  wait_time: number;
  user_name: string;
  days_ago: number;
};

export type DayRow = { day: number; percent: number };
export type HourRow = { hour: number; percent: number };

export type CommentRow = { text: string; rating: number; days_ago: number };

export type StatusRow = { status: boolean };

export type SignInRow = {
  status: boolean;
  redid: number | null;
  name: string | null;
};

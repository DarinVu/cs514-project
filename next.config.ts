import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * `cacheComponents` is Next 16's strict caching mode. It is off here on
   * purpose: it refuses to prerender any page that reads the clock,
   * `searchParams`, or a database unless you wrap each access in `<Suspense>`
   * or opt the route out. Several of our pages are live by nature (wait times,
   * "open today"), so that would mean boilerplate on nearly every page.
   *
   * Pages that need request-time rendering call `connection()` instead — see
   * `requestTimeNow` / `requestTimeToday` in `src/lib/format.ts`.
   *
   * If the team later wants the stricter mode, flip this to `true` and expect
   * to add `<Suspense>` boundaries or `export const instant = false`.
   */
  cacheComponents: false,
  // Requires cacheComponents, so it goes off with it.
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

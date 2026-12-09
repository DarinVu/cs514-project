# SDSU Food

A food review and recommendation app for on-campus eateries: live wait times,
deals, ratings, and friend activity. CS 514 team project.

**There is no database yet.** Every screen runs on seed data so the UI can be
built and deployed today. See [Adding the database](#adding-the-database).

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build — **run this before pushing**, it typechecks too |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Typecheck on its own |

There are no tests yet. Nothing is set up to run them, so if you add tests,
add the runner and a `test` script in the same PR.

## Deploying

Import the repo at [vercel.com/new](https://vercel.com/new) and accept the
defaults — Vercel detects Next.js on its own. No environment variables are
needed yet. Every push to `main` deploys to production; every PR gets a preview
URL, which is the easiest way to review each other's work.

## Screens

| Route | What's there |
| --- | --- |
| `/` | Browse eateries. Search by name, cuisine, or dish; sort by rating, wait, or price; pick a diet (vegetarian, vegan) to see who has dishes for it; filter to spots that are open now (on campus time), take the meal plan, or have a deal. Today's deals up top. |
| `/eateries/[id]` | One eatery: menu, hours, deals, ratings breakdown, busyness-by-hour chart, reviews, review form |
| `/report` | Self-report busyness and wait time, plus the latest reports from others |
| `/analytics` | Traffic trends by hour and by weekday, per eatery, plus a comparison table |
| `/friends` | Friend activity feed, friend search, and suggested friends |
| `/login` | Sign-in / create-account form |

## How the code is laid out

```
src/
  app/          one folder per route (Next.js App Router)
  components/   shared UI
  lib/
    types.ts      domain types — the contract between UI and backend
    data.ts       THE DATA LAYER. every read/write goes through here
    mock-data.ts  seed data. only data.ts imports this
    format.ts     display helpers (prices, hours, relative times)
```

### The one rule worth knowing

**Pages and components never touch `mock-data.ts`. They call `src/lib/data.ts`.**

Every function in `data.ts` is `async` and returns plain data, even though it
currently reads from a constant. That's what makes the database swap a
one-file change instead of a rewrite.

```ts
// Good — works today, works after the DB lands
const eateries = await getEateries();

// Bad — breaks the moment the data moves
import { eateries } from "@/lib/mock-data";
```

### Adding the database

1. Leave `types.ts` alone if you can, or change it first and let the UI follow.
2. Rewrite the bodies in `data.ts` to query your database. Keep the signatures.
3. `submitWaitReport` and `submitComment` are stubs that return what they
   *would* have written. Make them actually write.
4. Delete `mock-data.ts` once nothing imports it.

The two forms that need wiring are marked with `TODO(db)` comments:
`src/components/ReportForm.tsx` and `src/components/CommentForm.tsx`. Auth is
marked `TODO(auth)` in `src/components/SignInForm.tsx`. Until auth exists,
`getCurrentUser()` returns a hardcoded user.

### Styling

Tailwind v4. Colors come from CSS custom properties in
`src/app/globals.css` — use `bg-surface`, `text-muted`, `border-border`,
`bg-accent` and friends rather than raw Tailwind colors, so light and dark mode
both keep working. Dark mode follows the OS setting; there's no toggle.

Charts are single-series bars where length carries the magnitude, so every bar
is the same accent color. Reuse `BusynessChart` rather than adding a chart
library.

### A Next.js gotcha

`cacheComponents` is turned **off** in `next.config.ts` — the reasoning is in a
comment there. The practical upshot: if your page needs the current time, get it
from `requestTimeNow()` or `requestTimeToday()` in `src/lib/format.ts` and pass
it down as a prop, rather than calling `new Date()` inside a component. Pages
that read the clock render per-request instead of being cached, which is what we
want for live wait times.

import Link from "next/link";
import { notFound } from "next/navigation";
import { BusynessBadge } from "@/components/BusynessBadge";
import { BusynessChart } from "@/components/BusynessChart";
import { Card, CardTitle } from "@/components/Card";
import { CommentForm } from "@/components/CommentForm";
import { CommentList } from "@/components/CommentList";
import { RatingBars } from "@/components/RatingBars";
import { StarRating } from "@/components/StarRating";
import {
  getCommentsForEatery,
  getDealsForEatery,
  getEatery,
  getHourlyTraffic,
  getUsers,
} from "@/lib/data";
import {
  campusClockParts,
  DIETARY_LABEL,
  formatHoursRange,
  formatHour,
  formatPrice,
  isEateryOpenNow,
  priceLabel,
  requestTimeNow,
} from "@/lib/format";
import { getSession } from "@/lib/session";

export default async function EateryPage({ params }: PageProps<"/eateries/[id]">) {
  const { id } = await params;
  const eatery = await getEatery(id);
  if (!eatery) notFound();

  const [deals, comments, traffic, users, session] = await Promise.all([
    getDealsForEatery(id),
    getCommentsForEatery(id),
    getHourlyTraffic(id),
    getUsers(),
    getSession(),
  ]);
  // Reading the clock makes this page request-time rendered, which is what
  // we want: busyness and "open today" are live.
  const now = await requestTimeNow();
  const today = campusClockParts(now).day;
  const openNow = isEateryOpenNow(eatery.hours, now);

  return (
    <>
      <Link
        href="/"
        className="mb-4 inline-block text-sm text-muted hover:text-accent"
      >
        ← All eateries
      </Link>

      <header className="mb-6 flex flex-wrap items-start gap-4">
        <span aria-hidden className="text-4xl">
          {eatery.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {eatery.name}
          </h1>
          <p className="text-sm text-muted">
            {eatery.location} · {eatery.cuisine} · {priceLabel(eatery.priceLevel)}
            {eatery.acceptsMealPlan ? " · Meal plan accepted" : ""}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <StarRating value={eatery.ratings.overall} />
            <span className="text-sm text-muted">
              {eatery.reviewCount} reviews
            </span>
            <BusynessBadge
              level={eatery.busyness}
              waitMinutes={eatery.waitMinutes}
            />
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                openNow
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  : "bg-surface-muted text-muted"
              }`}
            >
              {openNow ? "Open now" : "Closed"}
            </span>
          </div>
          {eatery.dietaryOptions.length > 0 ? (
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {eatery.dietaryOptions.map((option) => (
                <li
                  key={option}
                  className="rounded-full bg-surface-muted px-2.5 py-0.5 text-xs text-muted"
                >
                  {DIETARY_LABEL[option]}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <Link
          href={`/report?eatery=${eatery.id}`}
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-contrast hover:opacity-90"
        >
          Report the wait
        </Link>
      </header>

      <p className="mb-8 max-w-prose text-muted">{eatery.blurb}</p>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <CardTitle>Menu</CardTitle>
            <ul className="divide-y divide-border">
              {eatery.menu.map((item) => (
                <li key={item.id} className="flex gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted">{item.description}</p>
                    {item.tags.length > 0 ? (
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] text-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                  <span className="text-sm font-medium tabular-nums">
                    {formatPrice(item.price)}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <CardTitle>Typical busyness by hour</CardTitle>
            <BusynessChart
              bars={traffic.map((point) => ({
                label: formatHour(point.hour),
                fullLabel: formatHour(point.hour),
                value: point.level,
              }))}
              caption={`Average over the last 30 days of student reports. Peak is ${
                traffic.length > 0
                  ? formatHour(
                      traffic.reduce((a, b) => (b.level > a.level ? b : a)).hour,
                    )
                  : "unknown"
              }.`}
            />
          </Card>

          <Card>
            <CardTitle>Reviews ({comments.length})</CardTitle>
            <CommentList comments={comments} users={users} now={now} />
            <div className="mt-5 border-t border-border pt-5">
              <CommentForm eateryId={eatery.id} signedIn={session !== null} />
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card>
            <CardTitle>Hours</CardTitle>
            <dl className="space-y-1.5 text-sm">
              {eatery.hours.map((entry) => (
                <div
                  key={entry.day}
                  className={`flex justify-between ${
                    entry.day === today ? "font-medium text-accent" : "text-muted"
                  }`}
                >
                  <dt>{entry.day}</dt>
                  <dd>{formatHoursRange(entry)}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card>
            <CardTitle>Ratings breakdown</CardTitle>
            <RatingBars ratings={eatery.ratings} />
          </Card>

          <Card>
            <CardTitle>Deals</CardTitle>
            {deals.length === 0 ? (
              <p className="text-sm text-muted">No deals posted right now.</p>
            ) : (
              <ul className="space-y-3">
                {deals.map((deal) => (
                  <li key={deal.id}>
                    <p className="text-sm font-medium">{deal.title}</p>
                    <p className="text-xs text-muted">{deal.description}</p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-wide text-muted">
                      {deal.days.length === 0 ? "Every day" : deal.days.join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}

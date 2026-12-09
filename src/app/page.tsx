import Link from "next/link";
import { Card, CardTitle } from "@/components/Card";
import { EateryBrowser } from "@/components/EateryBrowser";
import { PageHeader } from "@/components/PageHeader";
import { getDeals, getEateries } from "@/lib/data";
import { isOpenAt, requestTimeNow, todayWeekday } from "@/lib/format";

export default async function HomePage() {
  const [eateries, deals] = await Promise.all([getEateries(), getDeals()]);
  const now = await requestTimeNow();
  const today = todayWeekday(now);

  // Worked out here on the server and passed down, so the browser never reads
  // its own clock and the "open now" filter can't disagree with the render.
  const openNowIds = eateries
    .filter((e) => isOpenAt(e.hours, now))
    .map((e) => e.id);

  // A deal with no days listed runs every day.
  const todaysDeals = deals.filter(
    (d) => d.days.length === 0 || d.days.includes(today),
  );
  const eateryName = (id: string) =>
    eateries.find((e) => e.id === id)?.name ?? id;

  return (
    <>
      <PageHeader
        title="Where should you eat?"
        subtitle="Live wait times, deals, and ratings for eateries around campus — reported by students."
      />

      {todaysDeals.length > 0 ? (
        <Card className="mb-8 border-accent/30 bg-accent-soft">
          <CardTitle>Deals today ({today})</CardTitle>
          <ul className="grid gap-2 sm:grid-cols-2">
            {todaysDeals.map((deal) => (
              <li key={deal.id} className="text-sm">
                <Link
                  href={`/eateries/${deal.eateryId}`}
                  className="font-medium hover:text-accent"
                >
                  {deal.title}
                </Link>
                <span className="text-muted"> · {eateryName(deal.eateryId)}</span>
                <p className="text-xs text-muted">{deal.description}</p>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <EateryBrowser
        eateries={eateries}
        deals={deals}
        today={today}
        openNowIds={openNowIds}
      />

      <p className="mt-8 text-center text-sm text-muted">
        Seen a long line?{" "}
        <Link href="/report" className="font-medium text-accent hover:underline">
          Report a wait time
        </Link>{" "}
        so everyone else knows.
      </p>
    </>
  );
}

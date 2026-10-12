import Link from "next/link";
import { BusynessBadge } from "@/components/BusynessBadge";
import { BusynessChart } from "@/components/BusynessChart";
import { Card, CardTitle } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { StarRating } from "@/components/StarRating";
import {
  getEateries,
  getHourlyTraffic,
  getWeeklyTraffic,
} from "@/lib/data";
import { formatHour, priceLabel, requestTimeToday } from "@/lib/format";

const DAY_NAMES: Record<string, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

export default async function AnalyticsPage({
  searchParams,
}: PageProps<"/analytics">) {
  const { eatery } = await searchParams;
  const eateries = await getEateries();

  const selected =
    eateries.find((e) => e.id === eatery) ?? eateries[0];
  const [hourly, weekly] = await Promise.all([
    getHourlyTraffic(selected.id),
    getWeeklyTraffic(selected.id),
  ]);
  const today = await requestTimeToday();

  const busiestHour =
    hourly.length > 0
      ? hourly.reduce((a, b) => (b.level > a.level ? b : a))
      : undefined;
  const quietestHour =
    hourly.length > 0
      ? hourly.reduce((a, b) => (b.level < a.level ? b : a))
      : undefined;

  return (
    <>
      <PageHeader
        title="Analytics"
        subtitle="Traffic trends aggregated from student wait reports. Pick a place to see when to go — and when not to."
      />

      {/* Filters sit in one row above the charts. */}
      <div className="mb-5 flex flex-wrap gap-2">
        {eateries.map((e) => {
          const active = e.id === selected.id;
          return (
            <Link
              key={e.id}
              href={`/analytics?eatery=${e.id}`}
              aria-current={active ? "true" : undefined}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                active
                  ? "border-accent bg-accent-soft font-medium text-accent"
                  : "border-border text-muted hover:text-foreground"
              }`}
            >
              {e.name}
            </Link>
          );
        })}
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <Card>
          <p className="text-xs text-muted">Busiest hour</p>
          <p className="mt-1 text-2xl font-semibold">
            {busiestHour ? formatHour(busiestHour.hour) : "—"}
          </p>
          <p className="text-xs text-muted">
            {busiestHour ? `${busiestHour.level}% capacity` : "No data"}
          </p>
        </Card>
        <Card>
          <p className="text-xs text-muted">Best time to go</p>
          <p className="mt-1 text-2xl font-semibold">
            {quietestHour ? formatHour(quietestHour.hour) : "—"}
          </p>
          <p className="text-xs text-muted">
            {quietestHour ? `${quietestHour.level}% capacity` : "No data"}
          </p>
        </Card>
        <Card>
          <p className="text-xs text-muted">Reported wait now</p>
          <p className="mt-1 text-2xl font-semibold">
            {selected.waitMinutes} min
          </p>
          <p className="text-xs text-muted">{selected.reviewCount} reviews</p>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardTitle>{selected.name} — busyness by hour</CardTitle>
          <BusynessChart
            bars={hourly.map((point) => ({
              label: formatHour(point.hour),
              fullLabel: formatHour(point.hour),
              value: point.level,
            }))}
            caption="Percent of peak capacity, averaged across the last 30 days."
          />
        </Card>

        <Card>
          <CardTitle>{selected.name} — busyness by day</CardTitle>
          <BusynessChart
            bars={weekly.map((point) => ({
              label: point.day,
              fullLabel: DAY_NAMES[point.day] ?? point.day,
              value: point.level,
            }))}
            caption={`Percent of peak capacity per weekday. Today is ${
              DAY_NAMES[today] ?? today
            }.`}
          />
        </Card>
      </div>

      <Card className="mt-5 overflow-x-auto">
        <CardTitle>All eateries, side by side</CardTitle>
        <table className="w-full min-w-120 text-left text-sm">
          <thead className="text-xs text-muted">
            <tr className="border-b border-border">
              <th scope="col" className="py-2 pr-3 font-medium">Place</th>
              <th scope="col" className="py-2 pr-3 font-medium">Rating</th>
              <th scope="col" className="py-2 pr-3 font-medium">Price</th>
              <th scope="col" className="py-2 pr-3 font-medium">Wait</th>
              <th scope="col" className="py-2 font-medium">Right now</th>
            </tr>
          </thead>
          <tbody>
            {eateries.map((e) => (
              <tr key={e.id} className="border-b border-border last:border-0">
                <th scope="row" className="py-2.5 pr-3 font-normal">
                  <Link
                    href={`/eateries/${e.id}`}
                    className="font-medium hover:text-accent"
                  >
                    {e.name}
                  </Link>
                </th>
                <td className="py-2.5 pr-3">
                  <StarRating value={e.ratings.overall} />
                </td>
                <td className="py-2.5 pr-3 text-muted">
                  {priceLabel(e.priceLevel)}
                </td>
                <td className="py-2.5 pr-3 tabular-nums text-muted">
                  {e.waitMinutes} min
                </td>
                <td className="py-2.5">
                  <BusynessBadge level={e.busyness} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

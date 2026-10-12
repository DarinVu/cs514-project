import type { Ratings } from "@/lib/types";

const ROWS: { key: keyof Ratings; label: string }[] = [
  { key: "affordability", label: "Affordability" },
  { key: "healthiness", label: "Healthy" },
  { key: "service", label: "Service" },
  { key: "speed", label: "Speed" },
];

/**
 * The four classification ratings as horizontal meters (0-5).
 * `overall` is shown separately as stars, so it is not repeated here.
 */
export function RatingBars({ ratings }: { ratings: Ratings }) {
  return (
    <dl className="space-y-2.5">
      {ROWS.map(({ key, label }) => {
        const value = ratings[key];
        return (
          <div key={key} className="grid grid-cols-[6.5rem_1fr_2rem] items-center gap-3">
            <dt className="text-xs text-muted">{label}</dt>
            <dd
              className="h-1.5 overflow-hidden rounded-full bg-surface-muted"
              role="meter"
              aria-label={label}
              aria-valuenow={value}
              aria-valuemin={0}
              aria-valuemax={5}
            >
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${(value / 5) * 100}%` }}
              />
            </dd>
            <dd className="text-right text-xs font-medium tabular-nums">
              {value.toFixed(1)}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

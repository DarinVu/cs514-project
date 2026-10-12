import type { ReactNode } from "react";

export type ChartBar = {
  /** Axis tick label, e.g. "12PM" or "Mon". */
  label: string;
  /** Spoken label for screen readers and the hover tooltip. */
  fullLabel: string;
  /** 0-100. */
  value: number;
};

/**
 * Single-series magnitude bars.
 *
 * Length carries the magnitude, so every bar is the same accent hue — varying
 * color by value would double-encode for nothing. Only the peak gets a direct
 * label; the rest surface on hover. A screen-reader table backs the visual.
 */
export function BusynessChart({
  bars,
  caption,
  unit = "% busy",
}: {
  bars: ChartBar[];
  caption: ReactNode;
  unit?: string;
}) {
  if (bars.length === 0) {
    return <p className="text-sm text-muted">No traffic data yet.</p>;
  }

  const peak = bars.reduce((a, b) => (b.value > a.value ? b : a));

  return (
    <figure>
      <div className="flex h-44 items-end gap-[2px]" role="presentation">
        {bars.map((bar) => {
          const isPeak = bar.label === peak.label;
          return (
            <div
              key={bar.label}
              className="group relative flex h-full flex-1 flex-col justify-end"
            >
              {/* Tooltip. CSS-only so the chart stays a server component. */}
              <div className="pointer-events-none absolute inset-x-0 bottom-full z-10 mb-1 hidden justify-center group-hover:flex">
                <span className="whitespace-nowrap rounded-md border border-border bg-surface px-2 py-1 text-xs shadow-sm">
                  {bar.fullLabel}: {bar.value}
                  {unit}
                </span>
              </div>

              {isPeak ? (
                <span className="mb-1 text-center text-[10px] font-medium tabular-nums text-muted">
                  {bar.value}
                </span>
              ) : null}

              <div
                className={`w-full rounded-t-[4px] bg-accent transition-opacity ${
                  isPeak ? "" : "opacity-55 group-hover:opacity-100"
                }`}
                style={{ height: `${Math.max(bar.value, 1.5)}%` }}
              />
            </div>
          );
        })}
      </div>

      {/* Baseline + ticks. Recessive on purpose. */}
      <div className="mt-1.5 flex gap-[2px] border-t border-border pt-1.5">
        {bars.map((bar) => (
          <div
            key={bar.label}
            className="flex-1 text-center text-[10px] text-muted"
          >
            {bar.label}
          </div>
        ))}
      </div>

      <figcaption className="mt-2 text-xs text-muted">{caption}</figcaption>

      <table className="sr-only">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">When</th>
            <th scope="col">Busyness ({unit})</th>
          </tr>
        </thead>
        <tbody>
          {bars.map((bar) => (
            <tr key={bar.label}>
              <th scope="row">{bar.fullLabel}</th>
              <td>{bar.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

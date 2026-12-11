import Link from "next/link";
import { BusynessBadge } from "./BusynessBadge";
import { StarRating } from "./StarRating";
import {
  BUSYNESS_CLASS,
  DIETARY_LABEL,
  formatHoursRange,
  hoursForDay,
  priceLabel,
} from "@/lib/format";
import type { Diet } from "@/lib/diet";
import type { Deal, Eatery, Weekday } from "@/lib/types";

export function EateryCard({
  eatery,
  deals = [],
  today,
  isOpen,
  dietDishes,
}: {
  eatery: Eatery;
  /** Deals for this eatery; the count is shown as a nudge. */
  deals?: Deal[];
  /** Passed down from the page so this component never reads the clock. */
  today: Weekday;
  /** Whether the eatery is currently open, computed at request/render time. */
  isOpen?: boolean;
  /** Dishes that fit the chosen diet filter. Omit when no diet is picked. */
  dietDishes?: { diet: Diet; count: number };
}) {
  const todayHours = formatHoursRange(hoursForDay(eatery.hours, today));

  return (
    <Link
      href={`/eateries/${eatery.id}`}
      className="group flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/50"
    >
      <div className="flex items-start gap-3">
        <span aria-hidden className="text-2xl">
          {eatery.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold group-hover:text-accent">
            {eatery.name}
          </h3>
          <p className="truncate text-xs text-muted">{eatery.location}</p>
        </div>
        <BusynessBadge level={eatery.busyness} waitMinutes={eatery.waitMinutes} />
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-muted">{eatery.blurb}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted">
        <StarRating value={eatery.ratings.overall} />
        <span>({eatery.reviewCount})</span>
        <span aria-hidden>·</span>
        <span>
          <span className="sr-only">Price level </span>
          {priceLabel(eatery.priceLevel)}
        </span>
        <span aria-hidden>·</span>
        <span>{eatery.cuisine}</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-xs">
        <span className="text-muted">
          Today: <span className="text-foreground">{todayHours}</span>
        </span>
        {isOpen === undefined ? null : isOpen ? (
          <span
            className={`rounded-full px-2 py-0.5 font-medium ${BUSYNESS_CLASS.quiet}`}
          >
            Open now
          </span>
        ) : (
          <span className="rounded-full bg-surface-muted px-2 py-0.5 text-muted">
            Closed now
          </span>
        )}
        {dietDishes && dietDishes.count > 0 ? (
          <span className="rounded-full bg-surface-muted px-2 py-0.5 text-foreground">
            {dietDishes.count} {dietDishes.diet}{" "}
            {dietDishes.count === 1 ? "dish" : "dishes"}
          </span>
        ) : null}
        {eatery.acceptsMealPlan ? (
          <span className="rounded-full bg-surface-muted px-2 py-0.5 text-muted">
            Meal plan
          </span>
        ) : null}
        {eatery.dietaryOptions.map((option) => (
          <span
            key={option}
            className="rounded-full bg-surface-muted px-2 py-0.5 text-muted"
          >
            {DIETARY_LABEL[option]}
          </span>
        ))}
        {deals.length > 0 ? (
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent">
            {deals.length} {deals.length === 1 ? "deal" : "deals"}
          </span>
        ) : null}
      </div>
    </Link>
  );
}

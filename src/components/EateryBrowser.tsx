"use client";

import { useMemo, useState } from "react";
import { EateryCard } from "./EateryCard";
import { EateryFiltersBar } from "./EateryFiltersBar";
import { countDietDishes, type Diet } from "@/lib/diet";
import {
  DEFAULT_EATERY_FILTERS,
  filterEateries,
  groupDealsByEatery,
  sortEateries,
  type EateryFilterState,
  type SortKey,
} from "@/lib/eatery-filters";
import { BUSYNESS_LEVELS, isEateryOpenNow } from "@/lib/format";
import type { Deal, Eatery, Weekday } from "@/lib/types";

/**
 * Search + sort over the eatery list. Client-side on purpose — the full list
 * is small, and this keeps filtering instant. If the list grows past a few
 * dozen, move this to a server query.
 */
export function EateryBrowser({
  eateries,
  deals,
  today,
  nowIso,
}: {
  eateries: Eatery[];
  deals: Deal[];
  today: Weekday;
  nowIso: string;
}) {
  const [filters, setFilters] = useState<EateryFilterState>(
    DEFAULT_EATERY_FILTERS,
  );
  const [sort, setSort] = useState<SortKey>("recommended");

  const now = useMemo(() => new Date(nowIso), [nowIso]);
  const dealsByEatery = useMemo(() => groupDealsByEatery(deals), [deals]);

  const visible = useMemo(() => {
    const matches = filterEateries(eateries, filters, dealsByEatery, now);
    return sortEateries(matches, sort);
  }, [eateries, filters, sort, dealsByEatery, now]);

  const quietest =
    eateries.length > 0
      ? [...eateries].sort(
          (a, b) =>
            BUSYNESS_LEVELS.indexOf(a.busyness) -
            BUSYNESS_LEVELS.indexOf(b.busyness),
        )[0]
      : undefined;

  const activeMenuDiet: Diet | undefined = filters.dietary.includes("vegan")
    ? "vegan"
    : filters.dietary.includes("vegetarian")
      ? "vegetarian"
      : undefined;

  return (
    <div>
      <EateryFiltersBar
        filters={filters}
        onChange={setFilters}
        sort={sort}
        onSortChange={setSort}
        statusText={
          quietest ? `Quietest right now: ${quietest.name}` : undefined
        }
      />

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted">
          Nothing matches that. Try a different search or clear the filters.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {visible.map((eatery) => (
            <EateryCard
              key={eatery.id}
              eatery={eatery}
              deals={dealsByEatery.get(eatery.id) ?? []}
              today={today}
              isOpen={isEateryOpenNow(eatery.hours, now)}
              dietDishes={
                activeMenuDiet
                  ? {
                      diet: activeMenuDiet,
                      count: countDietDishes(eatery, activeMenuDiet),
                    }
                  : undefined
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

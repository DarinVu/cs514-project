"use client";

import { useMemo, useState } from "react";
import { EateryCard } from "./EateryCard";
import type { Deal, Eatery, Weekday } from "@/lib/types";
import { BUSYNESS_LEVELS } from "@/lib/format";
import { DIETS, countDietDishes, type Diet } from "@/lib/diet";

type SortKey = "recommended" | "rating" | "wait" | "price";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "recommended", label: "Recommended" },
  { key: "rating", label: "Top rated" },
  { key: "wait", label: "Shortest wait" },
  { key: "price", label: "Cheapest" },
];

/**
 * Search + sort over the eatery list. Client-side on purpose — the full list
 * is small, and this keeps filtering instant. If the list grows past a few
 * dozen, move this to a server query.
 */
export function EateryBrowser({
  eateries,
  deals,
  today,
  openNowIds,
}: {
  eateries: Eatery[];
  deals: Deal[];
  today: Weekday;
  /** Ids of eateries open at request time, worked out on the server. */
  openNowIds: string[];
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("recommended");
  const [mealPlanOnly, setMealPlanOnly] = useState(false);
  const [dealsOnly, setDealsOnly] = useState(false);
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [diet, setDiet] = useState<Diet | "any">("any");

  const openNow = useMemo(() => new Set(openNowIds), [openNowIds]);

  const dealsByEatery = useMemo(() => {
    const map = new Map<string, Deal[]>();
    for (const deal of deals) {
      map.set(deal.eateryId, [...(map.get(deal.eateryId) ?? []), deal]);
    }
    return map;
  }, [deals]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matches = eateries.filter((e) => {
      if (mealPlanOnly && !e.acceptsMealPlan) return false;
      if (dealsOnly && !dealsByEatery.has(e.id)) return false;
      if (openNowOnly && !openNow.has(e.id)) return false;
      if (diet !== "any" && countDietDishes(e, diet) === 0) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.cuisine.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.menu.some((item) => item.name.toLowerCase().includes(q))
      );
    });

    const sorted = [...matches];
    switch (sort) {
      case "rating":
        sorted.sort((a, b) => b.ratings.overall - a.ratings.overall);
        break;
      case "wait":
        sorted.sort((a, b) => a.waitMinutes - b.waitMinutes);
        break;
      case "price":
        sorted.sort((a, b) => a.priceLevel - b.priceLevel);
        break;
      case "recommended":
        // Same stub ranking as the server recommender: rating, less the wait.
        sorted.sort(
          (a, b) =>
            b.ratings.overall -
            b.waitMinutes / 20 -
            (a.ratings.overall - a.waitMinutes / 20),
        );
        break;
    }
    return sorted;
  }, [
    eateries,
    query,
    sort,
    mealPlanOnly,
    dealsOnly,
    openNowOnly,
    openNow,
    diet,
    dealsByEatery,
  ]);

  const quietest = [...eateries].sort(
    (a, b) =>
      BUSYNESS_LEVELS.indexOf(a.busyness) - BUSYNESS_LEVELS.indexOf(b.busyness),
  )[0];

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-55 flex-1">
          <span className="sr-only">Search eateries</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a place, cuisine, or dish…"
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted"
          />
        </label>

        <label className="text-sm">
          <span className="sr-only">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm">
          <span className="sr-only">Diet</span>
          <select
            value={diet}
            onChange={(e) => setDiet(e.target.value as Diet | "any")}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm"
          >
            <option value="any">Any diet</option>
            {DIETS.map((d) => (
              <option key={d.key} value={d.key}>
                {d.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={openNowOnly}
            onChange={(e) => setOpenNowOnly(e.target.checked)}
            className="accent-accent"
          />
          Open now
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={mealPlanOnly}
            onChange={(e) => setMealPlanOnly(e.target.checked)}
            className="accent-accent"
          />
          Takes meal plan
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={dealsOnly}
            onChange={(e) => setDealsOnly(e.target.checked)}
            className="accent-accent"
          />
          Has a deal
        </label>
        <span className="ml-auto text-xs text-muted">
          Quietest right now: {quietest.name}
        </span>
      </div>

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
              openNow={openNow.has(eatery.id)}
              dietDishes={
                diet === "any"
                  ? undefined
                  : { diet, count: countDietDishes(eatery, diet) }
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

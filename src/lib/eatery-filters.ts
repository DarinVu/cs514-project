import { isEateryOpenNow } from "./format";
import type { Deal, DietaryOption, Eatery } from "./types";

export type SortKey = "recommended" | "rating" | "wait" | "price";

export const SORTS: { key: SortKey; label: string }[] = [
  { key: "recommended", label: "Recommended" },
  { key: "rating", label: "Top rated" },
  { key: "wait", label: "Shortest wait" },
  { key: "price", label: "Cheapest" },
];

export type EateryFilterState = {
  query: string;
  openNowOnly: boolean;
  mealPlanOnly: boolean;
  dealsOnly: boolean;
  dietary: DietaryOption[];
};

export const DEFAULT_EATERY_FILTERS: EateryFilterState = {
  query: "",
  openNowOnly: false,
  mealPlanOnly: false,
  dealsOnly: false,
  dietary: [],
};

export function groupDealsByEatery(deals: Deal[]): Map<string, Deal[]> {
  const map = new Map<string, Deal[]>();
  for (const deal of deals) {
    map.set(deal.eateryId, [...(map.get(deal.eateryId) ?? []), deal]);
  }
  return map;
}

export function hasActiveEateryFilters(filters: EateryFilterState): boolean {
  return (
    filters.query.trim().length > 0 ||
    filters.openNowOnly ||
    filters.mealPlanOnly ||
    filters.dealsOnly ||
    filters.dietary.length > 0
  );
}

export function filterEateries(
  eateries: Eatery[],
  filters: EateryFilterState,
  dealsByEatery: Map<string, Deal[]>,
  now: Date,
): Eatery[] {
  const q = filters.query.trim().toLowerCase();

  return eateries.filter((e) => {
    if (filters.openNowOnly && !isEateryOpenNow(e.hours, now)) return false;
    if (filters.mealPlanOnly && !e.acceptsMealPlan) return false;
    if (filters.dealsOnly && !dealsByEatery.has(e.id)) return false;
    if (
      filters.dietary.length > 0 &&
      !filters.dietary.every((option) => e.dietaryOptions.includes(option))
    ) {
      return false;
    }
    if (!q) return true;
    return (
      e.name.toLowerCase().includes(q) ||
      e.cuisine.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q) ||
      e.menu.some((item) => item.name.toLowerCase().includes(q))
    );
  });
}

export function sortEateries(eateries: Eatery[], sort: SortKey): Eatery[] {
  const sorted = [...eateries];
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
}

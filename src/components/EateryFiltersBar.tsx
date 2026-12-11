"use client";

import { DIETARY_OPTIONS } from "@/lib/format";
import {
  DEFAULT_EATERY_FILTERS,
  hasActiveEateryFilters,
  SORTS,
  type EateryFilterState,
  type SortKey,
} from "@/lib/eatery-filters";
import type { DietaryOption } from "@/lib/types";

/**
 * Shared search, sort, and dietary/status filter bar used by both the main
 * eatery list and the campus map view.
 */
export function EateryFiltersBar({
  filters,
  onChange,
  sort,
  onSortChange,
  statusText,
}: {
  filters: EateryFilterState;
  onChange: (next: EateryFilterState) => void;
  sort?: SortKey;
  onSortChange?: (next: SortKey) => void;
  statusText?: string;
}) {
  function toggleDietary(option: DietaryOption) {
    const nextDietary = filters.dietary.includes(option)
      ? filters.dietary.filter((item) => item !== option)
      : [...filters.dietary, option];
    onChange({ ...filters, dietary: nextDietary });
  }

  const hasFilters = hasActiveEateryFilters(filters);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-55 flex-1">
          <span className="sr-only">Search eateries</span>
          <input
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Search a place, cuisine, or dish…"
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted"
          />
        </label>

        {sort !== undefined && onSortChange ? (
          <label className="text-sm">
            <span className="sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(e) => onSortChange(e.target.value as SortKey)}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-sm"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-4 text-sm">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={filters.openNowOnly}
            onChange={(e) =>
              onChange({ ...filters, openNowOnly: e.target.checked })
            }
            className="accent-accent"
          />
          Open now
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={filters.mealPlanOnly}
            onChange={(e) =>
              onChange({ ...filters, mealPlanOnly: e.target.checked })
            }
            className="accent-accent"
          />
          Takes meal plan
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={filters.dealsOnly}
            onChange={(e) =>
              onChange({ ...filters, dealsOnly: e.target.checked })
            }
            className="accent-accent"
          />
          Has a deal
        </label>
        {statusText ? (
          <span className="ml-auto text-xs text-muted">{statusText}</span>
        ) : null}
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs">
        <span className="mr-1 text-muted">Dietary:</span>
        {DIETARY_OPTIONS.map(({ key, label }) => {
          const active = filters.dietary.includes(key);
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => toggleDietary(key)}
              className={`cursor-pointer rounded-full border px-3 py-1 font-medium transition-colors ${
                active
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border bg-surface text-muted hover:border-accent/40 hover:text-foreground"
              }`}
            >
              {label}
            </button>
          );
        })}
        {hasFilters ? (
          <button
            type="button"
            onClick={() => onChange(DEFAULT_EATERY_FILTERS)}
            className="ml-auto cursor-pointer text-xs text-muted underline-offset-2 hover:text-accent hover:underline"
          >
            Clear filters
          </button>
        ) : null}
      </div>
    </div>
  );
}

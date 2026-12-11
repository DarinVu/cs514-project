"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BusynessBadge } from "./BusynessBadge";
import { EateryFiltersBar } from "./EateryFiltersBar";
import {
  DEFAULT_EATERY_FILTERS,
  filterEateries,
  groupDealsByEatery,
  sortEateries,
  type EateryFilterState,
  type SortKey,
} from "@/lib/eatery-filters";
import {
  BUSYNESS_CLASS,
  BUSYNESS_LABEL,
  BUSYNESS_LEVELS,
  DIETARY_LABEL,
  isEateryOpenNow,
} from "@/lib/format";
import type { Deal, Eatery, Weekday } from "@/lib/types";

const CampusMap = dynamic(() => import("./CampusMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[440px] items-center justify-center rounded-xl border border-border bg-surface text-sm text-muted sm:h-[520px]">
      Loading SDSU campus map…
    </div>
  ),
});

export function MapBrowser({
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
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [resetSignal, setResetSignal] = useState(0);

  const now = useMemo(() => new Date(nowIso), [nowIso]);
  const dealsByEatery = useMemo(() => groupDealsByEatery(deals), [deals]);

  const visible = useMemo(() => {
    const matches = filterEateries(eateries, filters, dealsByEatery, now);
    return sortEateries(matches, sort);
  }, [eateries, filters, sort, dealsByEatery, now]);

  const activeSelectedId =
    selectedId && visible.some((e) => e.id === selectedId) ? selectedId : null;

  function handleResetView() {
    setSelectedId(null);
    setResetSignal((n) => n + 1);
  }

  return (
    <div>
      <EateryFiltersBar
        filters={filters}
        onChange={setFilters}
        sort={sort}
        onSortChange={setSort}
        statusText={`Showing ${visible.length} of ${eateries.length} campus eateries`}
      />

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
        <div className="flex flex-wrap items-center gap-2">
          <span>Wait legend:</span>
          {BUSYNESS_LEVELS.map((level) => (
            <span
              key={level}
              className={`rounded-full px-2 py-0.5 font-medium ${BUSYNESS_CLASS[level]}`}
            >
              {BUSYNESS_LABEL[level]}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={handleResetView}
          className="cursor-pointer rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
        >
          Center on SDSU
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CampusMap
            eateries={visible}
            dealsByEatery={dealsByEatery}
            today={today}
            now={now}
            selectedId={activeSelectedId}
            resetSignal={resetSignal}
            onSelect={setSelectedId}
          />
        </div>

        <aside className="flex flex-col gap-2.5 lg:max-h-[520px] lg:overflow-y-auto lg:pr-1">
          {visible.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted">
              No campus eateries match those filters.
            </p>
          ) : (
            visible.map((eatery) => {
              const isOpen = isEateryOpenNow(eatery.hours, now);
              const isSelected = activeSelectedId === eatery.id;
              return (
                <div
                  key={eatery.id}
                  onClick={() => setSelectedId(eatery.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedId(eatery.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`cursor-pointer rounded-xl border p-3.5 transition-colors ${
                    isSelected
                      ? "border-accent bg-accent-soft/50"
                      : "border-border bg-surface hover:border-accent/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {eatery.emoji} {eatery.name}
                      </p>
                      <p className="truncate text-xs text-muted">
                        {eatery.location}
                      </p>
                    </div>
                    <BusynessBadge
                      level={eatery.busyness}
                      waitMinutes={eatery.waitMinutes}
                    />
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span
                      className={`rounded-full px-2 py-0.5 font-medium ${
                        isOpen
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-surface-muted text-muted"
                      }`}
                    >
                      {isOpen ? "Open now" : "Closed"}
                    </span>
                    {eatery.dietaryOptions.map((option) => (
                      <span
                        key={option}
                        className="rounded-full bg-surface-muted px-2 py-0.5 text-muted"
                      >
                        {DIETARY_LABEL[option]}
                      </span>
                    ))}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between border-t border-border pt-2 text-xs">
                    <span className="text-muted">{eatery.cuisine}</span>
                    <Link
                      href={`/eateries/${eatery.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-medium text-accent hover:underline"
                    >
                      Details →
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </aside>
      </div>
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { submitWaitReportAction } from "@/app/actions";
import { BUSYNESS_LABEL, BUSYNESS_LEVELS } from "@/lib/format";
import type { BusynessLevel, Eatery } from "@/lib/types";

/**
 * Self-reporting screen: how long the line is right now. Saves through the
 * `submitWaitReportAction` Server Action.
 */
export function ReportForm({
  eateries,
  initialEateryId,
  signedIn,
}: {
  eateries: Eatery[];
  /** Reports are saved under the signed-in user, so guests are sent to sign in. */
  signedIn: boolean;
  /** Pre-selected when arriving from an eatery page. */
  initialEateryId?: string;
}) {
  const [eateryId, setEateryId] = useState(
    initialEateryId && eateries.some((e) => e.id === initialEateryId)
      ? initialEateryId
      : eateries[0]?.id ?? "",
  );
  const [waitMinutes, setWaitMinutes] = useState(5);
  const [busyness, setBusyness] = useState<BusynessLevel>("moderate");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const selected = eateries.find((e) => e.id === eateryId);

  if (done) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <p className="text-lg font-semibold">Report logged 🎉</p>
        <p className="mt-1 text-sm text-muted">
          You said {selected?.name} is “{BUSYNESS_LABEL[busyness].toLowerCase()}”
          with a {waitMinutes} minute wait. Thanks for helping everyone skip the
          line.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-contrast hover:opacity-90"
        >
          Report another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        startTransition(async () => {
          const result = await submitWaitReportAction({
            eateryId,
            waitMinutes,
            busyness,
          });
          if (result.ok) setDone(true);
          else setError(result.error);
        });
      }}
      className="space-y-6 rounded-xl border border-border bg-surface p-6"
    >
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Which place?</span>
        <select
          value={eateryId}
          onChange={(e) => setEateryId(e.target.value)}
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
        >
          {eateries.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name} — {e.location}
            </option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">How busy is it?</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BUSYNESS_LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setBusyness(level)}
              aria-pressed={busyness === level}
              className={`rounded-lg border px-3 py-2 text-sm transition-colors ${
                busyness === level
                  ? "border-accent bg-accent-soft font-medium text-accent"
                  : "border-border text-muted hover:text-foreground"
              }`}
            >
              {BUSYNESS_LABEL[level]}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
          How long did you wait?
          <span className="text-muted tabular-nums">
            {waitMinutes} {waitMinutes === 1 ? "minute" : "minutes"}
          </span>
        </span>
        <input
          type="range"
          min={0}
          max={45}
          step={1}
          value={waitMinutes}
          onChange={(e) => setWaitMinutes(Number(e.target.value))}
          className="w-full accent-accent"
        />
        <span className="mt-1 flex justify-between text-[10px] text-muted">
          <span>No wait</span>
          <span>45+ min</span>
        </span>
      </label>

      {error ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}

      {signedIn ? (
      <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-contrast hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Submitting…" : "Submit report"}
        </button>
      ) : (
        <a
          href="/login"
          className="block w-full rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-medium text-accent-contrast hover:opacity-90"
        >
          Sign in to submit a report
        </a>
      )}
    </form>
  );
}

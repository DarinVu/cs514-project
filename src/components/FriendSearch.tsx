"use client";

import { useMemo, useState } from "react";
import type { User } from "@/lib/types";

/**
 * Friend search. Filters an in-memory list for now; swap the `useMemo` for a
 * call to `searchUsers` in `src/lib/data.ts` when there is a real user table
 * (that will need a debounce and a transition).
 */
export function FriendSearch({
  candidates,
  friendIds,
}: {
  /** Everyone searchable, excluding the signed-in user. */
  candidates: User[];
  /** Ids already friended, so the button can say so. */
  friendIds: string[];
}) {
  const [query, setQuery] = useState("");
  const [requested, setRequested] = useState<string[]>([]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return candidates.filter((u) => u.name.toLowerCase().includes(q));
  }, [candidates, query]);

  return (
    <div>
      <label className="block">
        <span className="sr-only">Search for a friend by name</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted"
        />
      </label>

      {query.trim() === "" ? (
        <p className="mt-3 text-sm text-muted">
          Type a name to find classmates.
        </p>
      ) : results.length === 0 ? (
        <p className="mt-3 text-sm text-muted">No one by that name.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {results.map((user) => {
            const isFriend = friendIds.includes(user.id);
            const isRequested = requested.includes(user.id);
            return (
              <li
                key={user.id}
                className="flex items-center gap-3 rounded-lg border border-border px-3 py-2"
              >
                <span aria-hidden className="text-lg">
                  {user.emoji}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium">
                  {user.name}
                </span>
                {isFriend ? (
                  <span className="text-xs text-muted">Friends</span>
                ) : (
                  <button
                    type="button"
                    disabled={isRequested}
                    onClick={() => setRequested((ids) => [...ids, user.id])}
                    className="rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-accent-contrast hover:opacity-90 disabled:bg-surface-muted disabled:text-muted"
                  >
                    {isRequested ? "Requested" : "Add"}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

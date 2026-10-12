"use client";

import { useState } from "react";

/**
 * Review composer. Does not persist anything yet — it hands the payload to
 * `onSubmitted` so the parent can show it optimistically. Wire this to
 * `submitComment` in `src/lib/data.ts` once the database is in place.
 */
export function CommentForm({ eateryId }: { eateryId: string }) {
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-surface-muted p-4 text-sm">
        <p className="font-medium">Thanks — review captured.</p>
        <p className="mt-1 text-muted">
          Nothing is saved yet: there is no database behind this form.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setBody("");
            setRating(5);
          }}
          className="mt-3 text-accent hover:underline"
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // TODO(db): await submitComment({ eateryId, body, rating })
        void eateryId;
        setSubmitted(true);
      }}
      className="space-y-3"
    >
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-muted">
          Your rating
        </span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              aria-label={`${n} star${n === 1 ? "" : "s"}`}
              aria-pressed={rating === n}
              className={`size-8 rounded-md border text-sm ${
                n <= rating
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border text-muted"
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </label>

      <label className="block">
        <span className="mb-1 block text-xs font-medium text-muted">
          Comment
        </span>
        <textarea
          required
          rows={3}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="How was the food, the line, the service?"
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted"
        />
      </label>

      <button
        type="submit"
        className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-contrast hover:opacity-90"
      >
        Post review
      </button>
    </form>
  );
}

"use client";

import { useState, useTransition } from "react";
import { submitCommentAction } from "@/app/actions";

/**
 * Review composer. Saves through the `submitCommentAction` Server Action,
 * which also refreshes the eatery page so the new review shows up.
 */
export function CommentForm({
  eateryId,
  signedIn,
}: {
  eateryId: string;
  /** Reviews are saved under the signed-in user. */
  signedIn: boolean;
}) {
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (!signedIn) {
    return (
      <p className="text-sm text-muted">
        <a href="/login" className="font-medium text-accent hover:underline">
          Sign in
        </a>{" "}
        to post a review.
      </p>
    );
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-surface-muted p-4 text-sm">
        <p className="font-medium">Thanks — your review is posted.</p>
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
        setError(null);
        startTransition(async () => {
          const result = await submitCommentAction({ eateryId, body, rating });
          if (result.ok) setSubmitted(true);
          else setError(result.error);
        });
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
          maxLength={512}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="How was the food, the line, the service?"
          className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted"
        />
      </label>

      {error ? (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-contrast hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Posting…" : "Post review"}
      </button>
    </form>
  );
}

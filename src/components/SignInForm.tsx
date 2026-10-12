"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * Sign-in / sign-up form. Purely presentational — there is no auth provider
 * wired up yet. Whoever adds auth should replace the submit handler and keep
 * the field names (`redId`, `email`, `password`).
 */
export function SignInForm() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6 text-center">
        <p className="font-medium">No auth provider yet</p>
        <p className="mt-1 text-sm text-muted">
          The form works; nothing is checking your credentials. Browse as a
          guest in the meantime.
        </p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-contrast hover:opacity-90"
        >
          Keep browsing
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-5 grid grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1 text-sm">
        {(["signin", "signup"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className={`rounded-md py-1.5 transition-colors ${
              mode === m
                ? "bg-surface font-medium shadow-sm"
                : "text-muted hover:text-foreground"
            }`}
          >
            {m === "signin" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          // TODO(auth): hand off to the real auth provider.
          setSubmitted(true);
        }}
        className="space-y-4"
      >
        {mode === "signup" ? (
          <Field label="Full name" name="name" type="text" placeholder="Monty Montezuma" />
        ) : null}

        <Field
          label="SDSU email"
          name="email"
          type="email"
          placeholder="you@sdsu.edu"
        />

        {mode === "signup" ? (
          <Field
            label="RedID"
            name="redId"
            type="text"
            placeholder="820xxxxxx"
            hint="Used to verify you're a student. Never shown publicly."
          />
        ) : null}

        <Field label="Password" name="password" type="password" placeholder="••••••••" />

        <button
          type="submit"
          className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-contrast hover:opacity-90"
        >
          {mode === "signin" ? "Sign in" : "Create account"}
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-muted">
        Or{" "}
        <Link href="/" className="text-accent hover:underline">
          browse without an account
        </Link>
        .
      </p>
    </div>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  hint,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted">{label}</span>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted"
      />
      {hint ? <span className="mt-1 block text-[10px] text-muted">{hint}</span> : null}
    </label>
  );
}

"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { signInAction, signUpAction } from "@/app/actions";

/**
 * Sign-in / create-account form. Each mode posts to its own Server Action,
 * which sets the login cookie and sends the user home on success.
 */
export function SignInForm() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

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

      {/* Keyed so switching modes starts with a clean form and no old error. */}
      {mode === "signin" ? <SignIn key="signin" /> : <SignUp key="signup" />}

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

function SignIn() {
  const [state, action, pending] = useActionState(signInAction, null);
  return (
    <form action={action} className="space-y-4">
      <Field
        label="SDSU email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@sdsu.edu"
      />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="••••••••"
      />
      <FormError state={state} />
      <Submit pending={pending}>Sign in</Submit>
    </form>
  );
}

function SignUp() {
  const [state, action, pending] = useActionState(signUpAction, null);
  return (
    <form action={action} className="space-y-4">
      <Field
        label="Full name"
        name="name"
        type="text"
        autoComplete="name"
        placeholder="Monty Montezuma"
      />
      <Field
        label="Username"
        name="username"
        type="text"
        autoComplete="username"
        placeholder="monty"
      />
      <Field
        label="SDSU email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@sdsu.edu"
      />
      <Field
        label="RedID"
        name="redId"
        type="text"
        inputMode="numeric"
        placeholder="820xxxxxx"
        hint="Used to verify you're a student. Never shown publicly."
      />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        minLength={8}
      />
      <FormError state={state} />
      <Submit pending={pending}>Create account</Submit>
    </form>
  );
}

function FormError({ state }: { state: { ok: boolean; error?: string } | null }) {
  if (!state || state.ok || !state.error) return null;
  return (
    <p role="alert" className="text-sm text-red-600 dark:text-red-400">
      {state.error}
    </p>
  );
}

function Submit({
  pending,
  children,
}: {
  pending: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-contrast hover:opacity-90 disabled:opacity-60"
    >
      {pending ? "One moment…" : children}
    </button>
  );
}

function Field({
  label,
  hint,
  ...input
}: {
  label: string;
  name: string;
  type: string;
  hint?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted">{label}</span>
      <input
        required
        {...input}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm placeholder:text-muted"
      />
      {hint ? <span className="mt-1 block text-[10px] text-muted">{hint}</span> : null}
    </label>
  );
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { signIn, signUp, submitComment, submitWaitReport } from "@/lib/data";
import {
  endSession,
  getSession,
  hashPassword,
  startSession,
} from "@/lib/session";
import type { BusynessLevel } from "@/lib/types";

/**
 * Server Actions the client forms call. They run on the server, so the
 * Supabase config and the session secret never reach the browser.
 *
 * Server Actions can be called directly with a POST, so each one checks its
 * own input and, for writes, the signed-in user.
 */

export type ActionResult = { ok: true } | { ok: false; error: string };

const BUSYNESS: BusynessLevel[] = ["quiet", "moderate", "busy", "packed"];
const SIGNED_OUT: ActionResult = {
  ok: false,
  error: "Sign in to do that.",
};

function failure(err: unknown): ActionResult {
  console.error(err);
  return { ok: false, error: "Something went wrong. Try again in a moment." };
}

/* ------------------------------------------------------------------ writes */

export async function submitWaitReportAction(input: {
  eateryId: string;
  waitMinutes: number;
  busyness: BusynessLevel;
}): Promise<ActionResult> {
  const session = await getSession();
  if (!session) return SIGNED_OUT;
  if (!BUSYNESS.includes(input.busyness)) {
    return { ok: false, error: "Pick how busy it is." };
  }
  if (!(input.waitMinutes >= 0 && input.waitMinutes <= 180)) {
    return { ok: false, error: "Wait time looks off." };
  }
  try {
    await submitWaitReport({ ...input, redId: session.redId });
  } catch (err) {
    return failure(err);
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function submitCommentAction(input: {
  eateryId: string;
  body: string;
  rating: number;
}): Promise<ActionResult> {
  const session = await getSession();
  if (!session) return SIGNED_OUT;
  const body = input.body.trim();
  if (!body) return { ok: false, error: "Write something first." };
  if (!(input.rating >= 1 && input.rating <= 5)) {
    return { ok: false, error: "Pick a rating from 1 to 5." };
  }
  try {
    await submitComment({ ...input, body, redId: session.redId });
  } catch (err) {
    return failure(err);
  }
  revalidatePath(`/eateries/${input.eateryId}`);
  return { ok: true };
}

/* -------------------------------------------------------------------- auth */

function field(form: FormData, name: string): string {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function signInAction(
  _prev: ActionResult | null,
  form: FormData,
): Promise<ActionResult> {
  const email = field(form, "email").toLowerCase();
  const password = form.get("password");
  if (!EMAIL.test(email) || typeof password !== "string" || !password) {
    return { ok: false, error: "Enter your email and password." };
  }

  let user;
  try {
    user = await signIn({ email, passwordHash: hashPassword(password) });
  } catch (err) {
    return failure(err);
  }
  if (!user) return { ok: false, error: "Wrong email or password." };

  await startSession(user);
  revalidatePath("/", "layout");
  redirect("/");
}

export async function signUpAction(
  _prev: ActionResult | null,
  form: FormData,
): Promise<ActionResult> {
  const name = field(form, "name");
  const username = field(form, "username");
  const email = field(form, "email").toLowerCase();
  const redIdText = field(form, "redId");
  const password = form.get("password");

  if (!name || name.length > 128) {
    return { ok: false, error: "Enter your name." };
  }
  if (!/^[a-zA-Z0-9_.-]{3,32}$/.test(username)) {
    return {
      ok: false,
      error: "Usernames are 3-32 letters, numbers, dots, dashes or underscores.",
    };
  }
  if (!EMAIL.test(email) || email.length > 128) {
    return { ok: false, error: "Enter a valid email." };
  }
  if (!/^\d{9}$/.test(redIdText)) {
    return { ok: false, error: "A RedID is 9 digits." };
  }
  if (typeof password !== "string" || password.length < 8) {
    return { ok: false, error: "Use a password of at least 8 characters." };
  }

  const redId = Number(redIdText);
  let created;
  try {
    created = await signUp({
      redId,
      name,
      username,
      email,
      passwordHash: hashPassword(password),
    });
  } catch (err) {
    return failure(err);
  }
  if (!created) {
    return {
      ok: false,
      error: "That RedID, username or email already has an account.",
    };
  }

  await startSession({ redId, name });
  revalidatePath("/", "layout");
  redirect("/");
}

export async function signOutAction(): Promise<void> {
  await endSession();
  revalidatePath("/", "layout");
  redirect("/");
}

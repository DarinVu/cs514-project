"use server";

import { revalidatePath } from "next/cache";
import { submitComment, submitWaitReport } from "@/lib/data";
import type { BusynessLevel } from "@/lib/types";

/**
 * Server Actions the client forms call. They run on the server so the
 * Supabase config never ships to the browser.
 *
 * TODO(auth): there is no login yet, so writes go out as TEST_USER_REDID.
 * Once auth exists, read the signed-in user here instead.
 */

export type ActionResult = { ok: true } | { ok: false; error: string };

const BUSYNESS: BusynessLevel[] = ["quiet", "moderate", "busy", "packed"];

function failure(err: unknown): ActionResult {
  console.error(err);
  return {
    ok: false,
    error: err instanceof Error ? err.message : "Something went wrong.",
  };
}

export async function submitWaitReportAction(input: {
  eateryId: string;
  waitMinutes: number;
  busyness: BusynessLevel;
}): Promise<ActionResult> {
  if (!BUSYNESS.includes(input.busyness)) {
    return { ok: false, error: "Pick how busy it is." };
  }
  if (!(input.waitMinutes >= 0 && input.waitMinutes <= 180)) {
    return { ok: false, error: "Wait time looks off." };
  }
  try {
    await submitWaitReport(input);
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
  const body = input.body.trim();
  if (!body) return { ok: false, error: "Write something first." };
  if (!(input.rating >= 1 && input.rating <= 5)) {
    return { ok: false, error: "Pick a rating from 1 to 5." };
  }
  try {
    await submitComment({ ...input, body });
  } catch (err) {
    return failure(err);
  }
  revalidatePath(`/eateries/${input.eateryId}`);
  return { ok: true };
}

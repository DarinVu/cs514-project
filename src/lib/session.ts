/**
 * Login sessions: a signed cookie holding the signed-in user's RedID and name.
 *
 * The cookie is `<payload>.<signature>`, where the signature is an HMAC of the
 * payload with SESSION_SECRET. Anyone can read the payload, but nobody can
 * change it (say, to another RedID) without the secret, so the server can
 * trust whatever RedID a valid cookie carries.
 *
 * Server-only: uses `next/headers` and the secret.
 */

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "sdsu_session";
const MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

export type Session = { redId: number; name: string };

type Payload = Session & { exp: number };

function secret(): string {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) {
    throw new Error("SESSION_SECRET must be set to a long random string.");
  }
  return value;
}

function sign(data: string): string {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

/**
 * The 64-character password hash the database stores (SHA-256, hex).
 * Done here on the server so the browser only ever sends the password over
 * HTTPS to our own app, never to Supabase.
 */
export function hashPassword(password: string): string {
  return createHash("sha256").update(password, "utf8").digest("hex");
}

export async function getSession(): Promise<Session | null> {
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return null;

  const [data, signature] = raw.split(".");
  if (!data || !signature) return null;
  const expected = Buffer.from(sign(data));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8"),
    ) as Payload;
    if (typeof payload.redId !== "number" || payload.exp < Date.now()) {
      return null;
    }
    return { redId: payload.redId, name: payload.name };
  } catch {
    return null;
  }
}

/** Only callable from a Server Action or Route Handler. */
export async function startSession(session: Session): Promise<void> {
  const payload: Payload = {
    ...session,
    exp: Date.now() + MAX_AGE_SECONDS * 1000,
  };
  const data = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  (await cookies()).set(COOKIE, `${data}.${sign(data)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

/** Only callable from a Server Action or Route Handler. */
export async function endSession(): Promise<void> {
  (await cookies()).delete(COOKIE);
}

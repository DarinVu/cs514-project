-- sign_in: checks an email + password hash against user_data.
--
-- Run once in the Supabase SQL Editor. Safe to re-run (CREATE OR REPLACE).
--
-- p_password_hash is the SHA-256 hex of the password, the same 64-character
-- form sign_up stores; the Next.js server computes it (src/lib/session.ts).
-- The stored hash is never returned, only whether it matched.
--
-- Returns one row: (true, redid, name) on a match, (false, NULL, NULL)
-- otherwise. Email matching ignores case.

CREATE OR REPLACE FUNCTION public.sign_in (
  p_email VARCHAR(128),
  p_password_hash CHAR(64)
)
RETURNS TABLE (
  status BOOLEAN,
  redid INT,
  name VARCHAR(128)
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT true, u.redid::INT, u.name::VARCHAR(128)
  FROM user_data AS u
  WHERE lower(u.email) = lower(p_email)
    AND u.password_hash = p_password_hash
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN QUERY SELECT false, NULL::INT, NULL::VARCHAR(128);
  END IF;
END;
$$;

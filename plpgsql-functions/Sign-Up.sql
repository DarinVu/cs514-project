CREATE OR REPLACE FUNCTION public.sign_up (
  p_redid INT,
  p_name VARCHAR(128),
  p_username VARCHAR(128),
  p_email VARCHAR(128),
  p_password_hash CHAR(64)
)
RETURNS TABLE (
  status BOOLEAN
)
LANGUAGE plpgsql
SECURITY definer
AS $$
BEGIN
  INSERT INTO user_data (redid, name, username, email, password_hash)
  VALUES (p_redid, p_name, p_username, p_email, p_password_hash);
  RETURN query
  SELECT true;
END;
$$;

GRANT EXECUTE ON FUNCTION public.sign_up(INT,VARCHAR(128),VARCHAR(128),VARCHAR(128),CHAR(64)) TO anon, authenticated;

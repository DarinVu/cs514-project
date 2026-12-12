CREATE OR REPLACE FUNCTION public.submit_comment (
  p_user_redid INT,
  p_eatery_name VARCHAR(256),
  p_text VARCHAR(512),
  p_rating INT
)
RETURNS TABLE (
  status BOOLEAN
)
LANGUAGE plpgsql
SECURITY definer
AS $$
BEGIN
  INSERT INTO comment (user_redid, eatery_name, text, rating)
  VALUES (p_user_redid, p_eatery_name, p_text, p_rating::SMALLINT);
  RETURN query
  SELECT true;
END;
$$;

GRANT EXECUTE ON FUNCTION public.submit_comment(INT,VARCHAR(256),VARCHAR(512),INT) TO anon, authenticated;

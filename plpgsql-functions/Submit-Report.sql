CREATE OR REPLACE FUNCTION public.submit_report (
  p_user_redid INT,
  p_eatery_name VARCHAR(256),
  p_busyness INT,
  p_wait_time INT
)
RETURNS TABLE (
  status BOOLEAN
)
LANGUAGE plpgsql
SECURITY definer
AS $$
BEGIN
  INSERT INTO wait_report (user_redid, eatery_name, busyness, wait_time)
  VALUES (p_user_redid, p_eatery_name, p_busyness::SMALLINT, p_wait_time::SMALLINT);
  RETURN query
  SELECT true;
END;
$$;

GRANT EXECUTE ON FUNCTION public.submit_report(INT,VARCHAR(256),INT,INT) TO anon, authenticated;

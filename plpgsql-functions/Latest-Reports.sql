CREATE OR REPLACE FUNCTION public.get_latest_reports ()
RETURNS TABLE (
  eatery_name VARCHAR(256),
  busyness SMALLINT,
  wait_time SMALLINT,
  user_name VARCHAR(128),
  days_ago INT
)
LANGUAGE plpgsql
SECURITY definer
AS $$
BEGIN
  -- return top 5 results
  RETURN query
  SELECT *
  FROM (
    SELECT wait_report.eatery_name AS eatery_name, wait_report.busyness AS busyness, wait_report.wait_time AS wait_time, user_data.name AS user_name, (EXTRACT(EPOCH FROM (NOW() - wait_report.date)) / 86400)::INT AS days_ago
    FROM wait_report
    LEFT JOIN user_data
    ON user_data.redid = wait_report.user_redid
  ) AS results
  ORDER BY results.days_ago ASC
  LIMIT 5;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_latest_reports() TO anon, authenticated;

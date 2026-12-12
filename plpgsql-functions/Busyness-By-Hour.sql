CREATE OR REPLACE FUNCTION public.busyness_by_hour (request_eatery VARCHAR(256))
RETURNS TABLE (
  hour INT,
  percent SMALLINT
)
LANGUAGE plpgsql
SECURITY definer
AS $$
DECLARE
  peak_busyness FLOAT;
BEGIN
  -- CREATE busyness to hour table
  CREATE TEMP TABLE busy_to_hour ON COMMIT DROP AS
  SELECT busyness::INT as busyness,
  (EXTRACT( HOUR FROM ((wait_report.date)::TIME) ))::INT AS hour
  FROM wait_report
  WHERE wait_report.eatery_name = request_eatery;

  -- get peak busyness
  SELECT MAX(avg_busyness.avg_busyness)
  INTO peak_busyness
  FROM (
    SELECT busy_to_hour.hour AS hour, (AVG(busyness::FLOAT))::FLOAT AS avg_busyness
    FROM busy_to_hour
    GROUP BY busy_to_hour.hour
  ) AS avg_busyness;

  -- return busyness by hour
  RETURN query
  SELECT busy_to_hour.hour AS hour, (FLOOR((AVG(busyness::FLOAT))::FLOAT * 100 / peak_busyness))::SMALLINT AS percent
  FROM busy_to_hour
  GROUP BY busy_to_hour.hour;
END;
$$;

GRANT EXECUTE ON FUNCTION public.busyness_by_hour(VARCHAR(256)) TO anon, authenticated;

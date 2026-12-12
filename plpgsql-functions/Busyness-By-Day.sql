CREATE OR REPLACE FUNCTION public.busyness_by_day (request_eatery VARCHAR(256))
RETURNS TABLE (
  day INT,
  percent SMALLINT
)
LANGUAGE plpgsql
SECURITY definer
AS $$
DECLARE
  peak_busyness FLOAT;
BEGIN
  -- CREATE busyness to day table
  CREATE TEMP TABLE busy_to_day ON COMMIT DROP AS
  SELECT busyness::INT as busyness,
  (EXTRACT( ISODOW FROM ((wait_report.date)::DATE) ))::INT AS day
  FROM wait_report
  WHERE wait_report.eatery_name = request_eatery;

  -- get peak busyness
  SELECT MAX(avg_busyness.avg_busyness)
  INTO peak_busyness
  FROM (
    SELECT busy_to_day.day AS day, (AVG(busyness::FLOAT))::FLOAT AS avg_busyness
    FROM busy_to_day
    GROUP BY busy_to_day.day
  ) AS avg_busyness;

  -- return busyness by day
  RETURN query
  SELECT busy_to_day.day AS day, (FLOOR((AVG(busyness::FLOAT))::FLOAT * 100 / peak_busyness))::SMALLINT AS percent
  FROM busy_to_day
  GROUP BY busy_to_day.day;
END;
$$;

GRANT EXECUTE ON FUNCTION public.busyness_by_day(VARCHAR(256)) TO anon, authenticated;

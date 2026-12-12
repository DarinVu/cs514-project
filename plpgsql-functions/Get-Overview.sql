CREATE OR REPLACE FUNCTION public.get_overview (request_eatery VARCHAR(256))
RETURNS TABLE (
  busiest_hour INT,
  highest_percent SMALLINT,
  best_hour INT,
  lowest_percent SMALLINT,
  live_wait INT,
  review_count INT
)
LANGUAGE plpgsql
SECURITY definer
AS $$
DECLARE
  peak_busyness FLOAT;
  min_busyness FLOAT;
  busiest_hour INT;
  best_hour INT;
  highest_percent SMALLINT;
  lowest_percent SMALLINT;
  wait_time INT;
  review_count INT;
  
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

  -- get min busyness
  SELECT MIN(avg_busyness.avg_busyness)
  INTO min_busyness
  FROM (
    SELECT busy_to_hour.hour AS hour, (AVG(busyness::FLOAT))::FLOAT AS avg_busyness
    FROM busy_to_hour
    GROUP BY busy_to_hour.hour
  ) AS avg_busyness;

  -- get highest busyness percent
  SELECT 100
  INTO highest_percent;

  -- get lowest busyness percent
  SELECT (FLOOR((MIN(avg_busyness.avg_busyness))::FLOAT * 100 / peak_busyness))::SMALLINT AS percent
  INTO lowest_percent
  FROM (
    SELECT busy_to_hour.hour AS hour, (AVG(busyness::FLOAT))::FLOAT AS avg_busyness
    FROM busy_to_hour
    GROUP BY busy_to_hour.hour
  ) AS avg_busyness;

  -- get busiest hour
  SELECT avg_busyness.hour
  INTO busiest_hour
  FROM (
    SELECT busy_to_hour.hour AS hour, (AVG(busyness::FLOAT))::FLOAT AS avg_busyness
    FROM busy_to_hour
    GROUP BY busy_to_hour.hour
  ) AS avg_busyness
  WHERE avg_busyness.avg_busyness = peak_busyness
  LIMIT 1;

  -- get best hour
  SELECT avg_busyness.hour
  INTO best_hour
  FROM (
    SELECT busy_to_hour.hour AS hour, (AVG(busyness::FLOAT))::FLOAT AS avg_busyness
    FROM busy_to_hour
    GROUP BY busy_to_hour.hour
  ) AS avg_busyness
  WHERE avg_busyness.avg_busyness = min_busyness
  LIMIT 1;

  -- get estimated wait
  SELECT live_data.delay
  INTO wait_time
  FROM get_live_data() AS live_data
  WHERE live_data.eatery = request_eatery;

  -- get review count
  SELECT COUNT(*)
  INTO review_count
  FROM comment
  WHERE comment.eatery_name = request_eatery;

  -- return output
  RETURN query
  SELECT busiest_hour, highest_percent, best_hour, lowest_percent, wait_time, review_count;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_overview(VARCHAR(256)) TO anon, authenticated;

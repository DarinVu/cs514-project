CREATE OR REPLACE FUNCTION public.get_live_data ()
RETURNS TABLE (
  eatery VARCHAR(256),
  delay INT,
  population INT
)
LANGUAGE plpgsql
SECURITY definer
AS $$
DECLARE
  -- Temporary variables to compute live wait
  scale_factor FLOAT;
  sum_of_contributions FLOAT;
  calculated_wait_time INT;

  -- temporary variables to compute live busyness
  busyness_sum_of_contributions FLOAT;
  calculated_busyness INT;

  -- temporary variable to assign wait to eateries
  current_eatery VARCHAR(256);
BEGIN
  -- get hours since each report and map to wait time
  CREATE TEMP TABLE wait_and_time_since ON COMMIT DROP AS
  SELECT eatery_name::VARCHAR(256) AS eatery_name,
  wait_time::INT AS wait_time,
  busyness::INT as busyness,
  (EXTRACT(EPOCH FROM (NOW() - date)) / 3600.0)::FLOAT AS hours_since,
  NULL::INT AS live_wait_time,
  NULL::INT AS live_busyness
  FROM wait_report;

  -- compute live data independently for each eatery
  FOR current_eatery IN
    SELECT DISTINCT eatery_name
    FROM wait_and_time_since
  LOOP

    -- compute a scale factor for this eatery
    SELECT SUM(1.0 / EXP(hours_since / 12.0))::FLOAT
    INTO scale_factor
    FROM wait_and_time_since
    WHERE eatery_name = current_eatery;

    -- compute the sum of contributions for this eatery
    SELECT SUM(wait_time::FLOAT / EXP(hours_since / 12.0))::FLOAT
    INTO sum_of_contributions
    FROM wait_and_time_since
    WHERE eatery_name = current_eatery;

    -- compute the sum of contributions for busyness for this eatery
    SELECT SUM(busyness::FLOAT / EXP(hours_since / 12.0))::FLOAT
    INTO busyness_sum_of_contributions
    FROM wait_and_time_since
    WHERE eatery_name = current_eatery;

    -- get the live wait time for this eatery
    SELECT FLOOR((sum_of_contributions / scale_factor) + 0.5)::INT
    INTO calculated_wait_time;

    -- get the live busyness for this eatery
    SELECT FLOOR((busyness_sum_of_contributions / scale_factor) + 0.5)::INT
    INTO calculated_busyness;

    -- store the result for this eatery
    UPDATE wait_and_time_since
    SET live_wait_time = calculated_wait_time
    WHERE eatery_name = current_eatery;

    -- store the busyness result for this eatery
    UPDATE wait_and_time_since
    SET live_busyness = calculated_busyness
    WHERE eatery_name = current_eatery;

  END LOOP;

  -- CREATE output table
  RETURN query
  SELECT DISTINCT eatery_name, live_wait_time, live_busyness
  FROM wait_and_time_since;

END;
$$;

GRANT EXECUTE ON FUNCTION public.get_live_data() TO anon, authenticated;

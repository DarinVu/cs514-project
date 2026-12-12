CREATE OR REPLACE FUNCTION public.get_eatery_cards ()
RETURNS TABLE (
  eatery_name VARCHAR(256),
  location VARCHAR(64),
  description VARCHAR(512),
  live_wait_time INT,
  live_busyness VARCHAR(8),
  average_rating DECIMAL(3,2),
  review_count INT,
  pricyness VARCHAR(3),
  cuisine_type VARCHAR(64),
  open_time TIME,
  close_time TIME,
  meal_plan_options BOOLEAN,
  num_deals INT
)
LANGUAGE plpgsql
SECURITY definer
AS $$
BEGIN
  RETURN query
  SELECT eatery.name AS eatery_name, eatery.location AS location, eatery.description AS description, live_data.delay AS live_wait_time, busyness_to_string.text AS live_busyness, reviews.avg_rating AS average_rating, reviews.count_of AS review_count, eatery.pricyness AS pricyness, eatery.cuisine_type AS cuisine_type, todays_hours.open_time AS open_time, todays_hours.close_time AS close_time, eatery.meal_plan_available AS meal_plan_options, deal_count.count AS num_deals
  FROM eatery
  LEFT JOIN get_live_data() AS live_data
  ON eatery.name = live_data.eatery
  LEFT JOIN busyness_to_string
  ON live_data.population = busyness_to_string.id
  LEFT JOIN (
    SELECT DISTINCT comment.eatery_name, AVG(rating::FLOAT)::DECIMAL(3,2) AS avg_rating, COUNT(*)::INT AS count_of
    FROM comment
    GROUP BY comment.eatery_name
    ) AS reviews
  ON eatery.name = reviews.eatery_name
  LEFT JOIN (
    SELECT hours.eatery_name AS eatery_name, hours.open_time AS open_time, hours.close_time AS close_time
    FROM hours
    WHERE (SELECT EXTRACT(ISODOW FROM CURRENT_DATE)) = hours.day_of_the_week
  ) AS todays_hours
  ON eatery.name = todays_hours.eatery_name
  LEFT JOIN (
    SELECT deal.eatery_name AS eatery_name, COUNT(*)::INT AS count
    FROM deal
    GROUP BY deal.eatery_name
  ) AS deal_count
  ON deal_count.eatery_name = eatery.name;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_eatery_cards() TO anon, authenticated;

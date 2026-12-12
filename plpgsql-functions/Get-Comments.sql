CREATE OR REPLACE FUNCTION public.get_comments (request_eatery VARCHAR(256))
RETURNS TABLE (
  text VARCHAR(512),
  rating SMALLINT,
  days_ago INT
)
LANGUAGE plpgsql
SECURITY definer
AS $$
BEGIN
  RETURN query
  SELECT comment.text AS text, comment.rating AS rating, (EXTRACT(EPOCH FROM (NOW() - date)) / 86400)::INT AS days_ago
  FROM comment
  WHERE comment.eatery_name = request_eatery;
END;
$$;

GRANT EXECUTE ON FUNCTION public.get_comments(VARCHAR(256)) TO anon, authenticated;

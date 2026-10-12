/** Read-only star row. `value` is 0-5 and may be fractional. */
export function StarRating({
  value,
  showNumber = true,
}: {
  value: number;
  showNumber?: boolean;
}) {
  const rounded = Math.round(value);
  return (
    <span className="inline-flex items-center gap-1.5 text-sm">
      <span aria-hidden className="tracking-tight text-accent">
        {"★".repeat(rounded)}
        <span className="text-border">{"★".repeat(5 - rounded)}</span>
      </span>
      <span className="sr-only">{value.toFixed(1)} out of 5</span>
      {showNumber ? (
        <span className="font-medium">{value.toFixed(1)}</span>
      ) : null}
    </span>
  );
}

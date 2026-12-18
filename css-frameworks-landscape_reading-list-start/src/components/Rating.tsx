type RatingProps = { rating: number | null };

export default function Rating({ rating }: RatingProps) {
  if (rating === null) {
    return (
      <span className="text-sm text-fg-muted">
        Not rated
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={`Rated ${rating} out of 5`}
      className="text-rating"
    >
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  );
}

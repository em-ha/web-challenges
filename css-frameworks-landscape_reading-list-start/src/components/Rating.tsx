type RatingProps = { rating: number | null };

export default function Rating({ rating }: RatingProps) {
  if (rating === null) {
    return (
      <span className="text-sm text-slate-600 dark:text-slate-400">
        Not rated
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={`Rated ${rating} out of 5`}
      className="text-amber-700 dark:text-amber-400"
    >
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  );
}

import { Star } from "lucide-react";

interface StarsProps {
  rating: number;
  className?: string;
  starClassName?: string;
  emptyClassName?: string;
}

const STARS = [0, 1, 2, 3, 4] as const;

export function Stars({
  rating,
  className = "",
  starClassName = "size-4",
  emptyClassName = "text-slate-200",
}: StarsProps) {
  const percentage = Math.min(100, Math.max(0, (rating / 5) * 100));

  return (
    <span
      className={`relative inline-flex shrink-0 ${className}`}
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      <span className={`flex gap-0.5 ${emptyClassName}`} aria-hidden="true">
        {STARS.map((star) => (
          <Star
            key={star}
            className={`shrink-0 ${starClassName}`}
            fill="currentColor"
            strokeWidth={0}
          />
        ))}
      </span>
      <span
        className="absolute inset-y-0 left-0 overflow-hidden text-amber-400"
        style={{ width: `${percentage}%` }}
        aria-hidden="true"
      >
        <span className="flex w-max gap-0.5">
          {STARS.map((star) => (
            <Star
              key={star}
              className={`shrink-0 ${starClassName}`}
              fill="currentColor"
              strokeWidth={0}
            />
          ))}
        </span>
      </span>
    </span>
  );
}

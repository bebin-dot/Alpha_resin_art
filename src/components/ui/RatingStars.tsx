import { Star } from "lucide-react";

export function RatingStars({
  rating,
  count,
  size = "sm",
}: {
  rating: number;
  count?: number;
  size?: "sm" | "md";
}) {
  const iconClass = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5 text-[#C59B43]" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((idx) => (
          <Star
            key={idx}
            className={`${iconClass} ${
              idx <= rounded
                ? "fill-[#C59B43] text-[#C59B43]"
                : "fill-transparent text-[#D6CFC3]"
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-[#57534E]">
        {rating.toFixed(1)}
        {typeof count === "number" ? ` (${count})` : ""}
      </span>
    </div>
  );
}

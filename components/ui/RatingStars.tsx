import { cn } from "@/lib/utils";

interface Props {
  rating: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  showNumber?: boolean;
}

export default function RatingStars({ rating, max = 5, size = "md", showNumber = true }: Props) {
  const sizes = { sm: "text-sm", md: "text-base", lg: "text-xl" };
  return (
    <div className="flex items-center gap-1.5">
      <div className={cn("flex items-center gap-0.5", sizes[size])}>
        {Array.from({ length: max }).map((_, i) => {
          const filled = i < Math.floor(rating);
          const half = !filled && i < rating;
          return (
            <span key={i} className={cn(
              filled ? "text-saffron-400" : half ? "text-saffron-300" : "text-bark-200"
            )}>★</span>
          );
        })}
      </div>
      {showNumber && (
        <span className={cn("font-semibold text-bark-600", sizes[size])}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}

import { cn } from "@/lib/utils";

const BADGE_STYLES: Record<string, string> = {
  "Best Overall": "bg-terracotta-500 text-white",
  "Best Budget": "bg-saffron-400 text-bark-800",
  "Best Premium": "bg-bark-700 text-cream-100",
  "Editor's Choice": "bg-terracotta-200 text-terracotta-700",
  "Best Value": "bg-cream-300 text-bark-700",
};

interface Props {
  label: string;
  className?: string;
}

export default function Badge({ label, className }: Props) {
  return (
    <span className={cn(
      "inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide",
      BADGE_STYLES[label] ?? "bg-bark-200 text-bark-700",
      className
    )}>
      {label}
    </span>
  );
}

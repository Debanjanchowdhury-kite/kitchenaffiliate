import { ExternalLink } from "lucide-react";
import { amazonLink } from "@/lib/affiliate";
import { cn } from "@/lib/utils";

interface Props {
  asin: string;
  label?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

export default function AffiliateButton({
  asin,
  label = "Check Price on Amazon",
  variant = "primary",
  className,
}: Props) {
  const variants = {
    primary: "bg-saffron-400 hover:bg-saffron-300 text-bark-800",
    secondary: "bg-terracotta-500 hover:bg-terracotta-400 text-white",
    outline: "border-2 border-terracotta-500 text-terracotta-500 hover:bg-terracotta-50",
  };

  return (
    <a
      href={amazonLink(asin)}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={cn(
        "inline-flex items-center gap-2 font-bold py-3 px-6 rounded-xl transition-all text-sm",
        variants[variant],
        className
      )}
    >
      {label} <ExternalLink size={14} />
    </a>
  );
}

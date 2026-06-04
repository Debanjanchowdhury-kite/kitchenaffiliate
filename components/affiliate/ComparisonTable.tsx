import { ExternalLink } from "lucide-react";
import { Product } from "@/types";
import { amazonLink, formatPrice } from "@/lib/affiliate";
import RatingStars from "@/components/ui/RatingStars";
import Badge from "@/components/ui/Badge";

interface Props {
  products: Product[];
  title?: string;
}

export default function ComparisonTable({ products, title = "Quick Comparison" }: Props) {
  return (
    <div className="my-8 rounded-2xl border border-cream-300 overflow-hidden shadow-sm">
      <div className="bg-bark-800 text-cream-100 px-5 py-3">
        <h2 className="font-display text-lg font-bold">{title}</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="bg-cream-200 text-bark-700 text-xs uppercase tracking-wider font-semibold">
              <th className="text-left px-4 py-3 w-[35%]">Product</th>
              <th className="text-center px-4 py-3">Rating</th>
              <th className="text-right px-4 py-3">Price</th>
              <th className="text-center px-4 py-3">Verdict</th>
              <th className="text-center px-4 py-3">Buy</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id} className={`border-t border-cream-300 ${i % 2 === 1 ? "bg-cream-50" : "bg-white"}`}>
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-1">
                    {p.badge && <Badge label={p.badge} />}
                    <div className="text-xs text-bark-400 font-mono uppercase">{p.brand}</div>
                    <div className="font-semibold text-bark-800 text-sm leading-snug">{p.name}</div>
                  </div>
                </td>
                <td className="px-4 py-4 text-center">
                  <RatingStars rating={p.rating} size="sm" />
                </td>
                <td className="px-4 py-4 text-right">
                  <span className="font-mono font-bold text-bark-800">{formatPrice(p.price)}</span>
                </td>
                <td className="px-4 py-4 text-center">
                  <span className="text-xs text-bark-600 max-w-[140px] block text-left">{p.verdict}</span>
                </td>
                <td className="px-4 py-4 text-center">
                  <a href={amazonLink(p.asin)} target="_blank" rel="noopener noreferrer sponsored"
                    className="inline-flex items-center gap-1 bg-saffron-400 hover:bg-saffron-300 text-bark-800 font-bold text-xs py-2 px-3 rounded-lg transition-colors whitespace-nowrap">
                    Amazon <ExternalLink size={10} />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

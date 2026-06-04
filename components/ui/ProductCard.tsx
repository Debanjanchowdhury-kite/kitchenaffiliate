import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Product } from "@/types";
import { amazonLink, formatPrice } from "@/lib/affiliate";
import RatingStars from "./RatingStars";
import Badge from "./Badge";

interface Props {
  product: Product;
  reviewSlug?: string;
  featured?: boolean;
}

export default function ProductCard({ product, reviewSlug, featured = false }: Props) {
  return (
    <div className={`bg-white rounded-2xl border border-cream-300 overflow-hidden shadow-sm hover:shadow-md transition-all group ${featured ? "ring-2 ring-terracotta-400" : ""}`}>
      {product.badge && (
        <div className="bg-terracotta-500 text-white text-center py-1.5 text-xs font-bold uppercase tracking-widest">
          {product.badge}
        </div>
      )}
      <div className="p-5">
        {/* Image placeholder */}
        <div className="w-full h-40 bg-cream-200 rounded-xl mb-4 flex items-center justify-center overflow-hidden">
          {product.image ? (
            <Image src={product.image} alt={product.name} width={200} height={160}
              className="object-contain h-full w-full p-2" />
          ) : (
            <span className="text-4xl">🍳</span>
          )}
        </div>

        <div className="mb-1">
          <span className="text-xs text-bark-400 font-mono uppercase tracking-widest">{product.brand}</span>
        </div>
        <h3 className="font-display text-lg font-bold text-bark-800 mb-2 leading-tight group-hover:text-terracotta-500 transition-colors">
          {product.name}
        </h3>

        <RatingStars rating={product.rating} size="sm" />

        <p className="text-sm text-bark-500 mt-2 mb-3 leading-relaxed line-clamp-2">
          {product.verdict}
        </p>

        {/* Pros */}
        <ul className="mb-4 space-y-1">
          {product.pros.slice(0, 3).map((pro, i) => (
            <li key={i} className="text-xs text-bark-600 flex items-start gap-1.5">
              <span className="text-terracotta-400 mt-0.5 shrink-0">✓</span>
              {pro}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xs text-bark-400">Amazon price</div>
            <div className="text-xl font-bold text-bark-800 font-mono">
              {formatPrice(product.price)}
            </div>
          </div>
          {reviewSlug && (
            <Link href={`/review/${reviewSlug}`}
              className="text-xs text-terracotta-500 hover:text-terracotta-700 font-semibold">
              Full Review →
            </Link>
          )}
        </div>

        <a href={amazonLink(product.asin)} target="_blank" rel="noopener noreferrer sponsored"
          className="w-full flex items-center justify-center gap-2 bg-saffron-400 hover:bg-saffron-300 text-bark-800 font-bold py-2.5 px-4 rounded-xl transition-colors text-sm">
          <span>Check Price on Amazon</span>
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}

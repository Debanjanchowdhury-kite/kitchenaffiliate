import AffiliateButton from "@/components/affiliate/AffiliateButton";
import RatingStars from "@/components/ui/RatingStars";

interface Props {
  productName: string;
  rating: number;
  asin: string;
  verdict: string;
  price?: number;
}

export default function VerdictBox({ productName, rating, asin, verdict, price }: Props) {
  return (
    <div className="my-8 bg-bark-800 text-cream-100 rounded-2xl p-6">
      <div className="text-xs uppercase tracking-widest text-bark-300 mb-2 font-mono">Our Verdict</div>
      <h3 className="font-display text-xl font-bold mb-2">{productName}</h3>
      <div className="mb-3">
        <RatingStars rating={rating} size="lg" />
      </div>
      <p className="text-bark-200 text-sm leading-relaxed mb-5">{verdict}</p>
      <div className="flex flex-wrap gap-3 items-center">
        <AffiliateButton asin={asin} variant="secondary" label="Buy on Amazon.in" />
        {price && (
          <span className="text-bark-300 text-sm font-mono">
            ₹{price.toLocaleString("en-IN")} approx.
          </span>
        )}
      </div>
    </div>
  );
}

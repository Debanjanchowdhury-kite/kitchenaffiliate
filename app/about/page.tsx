import { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/affiliate";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.name} and how we review kitchen appliances for Indian homes.`,
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-14">
      <h1 className="font-display text-4xl font-bold text-bark-800 mb-4">About {SITE_CONFIG.name}</h1>
      <div className="prose max-w-none">
        <p className="text-lg text-bark-500 mb-6">
          {SITE_CONFIG.name} is an independent kitchen appliance review site for Indian homes. We help Indian families make smarter buying decisions — without paid promotions or brand bias.
        </p>
        <h2>Our Mission</h2>
        <p>
          Every Indian household deserves honest advice before spending ₹3,000 on a mixer grinder or ₹15,000 on a water purifier. We research, compare, and break down every buying decision so you can buy with confidence.
        </p>
        <h2>How We Review</h2>
        <p>
          Our reviews combine deep specification analysis, verified user reviews from Amazon.in and Flipkart, expert comparisons, and India-specific testing criteria — like how well a mixer handles idli batter, or which pressure cooker is best for gas vs induction.
        </p>
        <p>
          We do not accept payment from brands to write reviews. We do not feature sponsored content. When we recommend a product, it is because we genuinely believe it is the best option for our readers.
        </p>
        <h2>Affiliate Disclosure</h2>
        <p>
          We are a participant in the Amazon Associates India program. When you click our links and make a purchase, we earn a small commission at no additional cost to you. This commission is what keeps the lights on and allows us to keep publishing independent reviews.
        </p>
        <p>
          Commission income does not influence our recommendations. We recommend the best products first — then provide affiliate links to where you can buy them.
        </p>
        <h2>Contact Us</h2>
        <p>
          For review requests, corrections, or feedback: reach us at <strong>hello@desikitchen.in</strong>
        </p>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, ShieldCheck, Star, BookOpen } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { SITE_CONFIG, amazonSearch } from "@/lib/affiliate";

const FEATURED_REVIEWS = [
  {
    title: "Best Mixer Grinder in India 2026",
    slug: "best-mixer-grinder-india",
    category: "Mixer Grinder",
    catSlug: "mixer-grinder",
    excerpt: "We tested 12 mixer grinders for idli/dosa batter, dry masala grinding, and juice making. One brand dominated every test.",
    rating: 4.5,
    icon: "🌀",
  },
  {
    title: "Best Pressure Cooker in India 2026",
    slug: "best-pressure-cooker-india",
    category: "Pressure Cooker",
    catSlug: "pressure-cooker",
    excerpt: "Hawkins vs Prestige vs Pigeon — we settle the debate that every Indian family has been having for decades.",
    rating: 4.6,
    icon: "♨️",
  },
  {
    title: "Best Air Fryer in India 2026",
    slug: "best-air-fryer-india",
    category: "Air Fryer",
    catSlug: "air-fryer",
    excerpt: "Is an air fryer worth buying for Indian cooking? We tried samosas, pakoras, bhindi and more. Here's what we found.",
    rating: 4.4,
    icon: "🔥",
  },
];

const TRUST_SIGNALS = [
  { icon: "🚫", title: "No Sponsored Content", desc: "We never accept payment from brands to influence our reviews." },
  { icon: "🔬", title: "Thoroughly Researched", desc: "Every review is based on deep spec analysis, user reviews, and expert comparison." },
  { icon: "🇮🇳", title: "India-Specific Advice", desc: "We test for Indian cooking needs — idli batter, roti, masala, and more." },
  { icon: "🔄", title: "Regularly Updated", desc: "All reviews are updated when new models launch or prices change." },
];

export default function HomePage() {
  return (
    <div>
      {/* ─── HERO ─── */}
      <section className="relative bg-bark-800 overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, #B5451B 0%, transparent 50%), radial-gradient(circle at 80% 20%, #E8932A 0%, transparent 40%)",
        }} />
        <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-terracotta-500/20 text-terracotta-300 text-xs font-mono uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-terracotta-400 rounded-full animate-pulse" />
            Updated June 2026
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-cream-100 mb-5 leading-tight">
            India&apos;s Most Trusted<br />
            <span className="text-saffron-400">Kitchen Reviews</span>
          </h1>
          <p className="text-bark-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Honest, in-depth comparisons of mixer grinders, pressure cookers, gas stoves, air fryers and more — written for Indian homes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/category/mixer-grinder"
              className="inline-flex items-center gap-2 bg-terracotta-500 hover:bg-terracotta-400 text-white font-bold py-3.5 px-6 rounded-xl transition-colors text-sm">
              Browse Reviews <ArrowRight size={16} />
            </Link>
            <Link href="/blog"
              className="inline-flex items-center gap-2 bg-bark-700 hover:bg-bark-600 text-cream-200 font-semibold py-3.5 px-6 rounded-xl transition-colors text-sm border border-bark-600">
              Buying Guides <BookOpen size={16} />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
            {[
              { num: "200+", label: "Products Reviewed" },
              { num: "10", label: "Product Categories" },
              { num: "100%", label: "Independent" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-bold text-saffron-400">{stat.num}</div>
                <div className="text-xs text-bark-400 uppercase tracking-wide mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CATEGORIES ─── */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs text-terracotta-500 font-mono uppercase tracking-widest mb-1">Shop by Type</div>
            <h2 className="font-display text-3xl font-bold text-bark-800">All Categories</h2>
          </div>
          <Link href="/category" className="text-sm text-terracotta-500 hover:text-terracotta-700 font-semibold flex items-center gap-1">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CATEGORIES.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`}
              className="group bg-white hover:bg-terracotta-500 border border-cream-300 hover:border-terracotta-500 rounded-2xl p-4 transition-all text-center shadow-sm hover:shadow-md">
              <div className="text-3xl mb-2">{cat.icon}</div>
              <div className="font-semibold text-sm text-bark-800 group-hover:text-white leading-tight transition-colors">
                {cat.name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── FEATURED REVIEWS ─── */}
      <section className="bg-cream-200 py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="text-xs text-terracotta-500 font-mono uppercase tracking-widest mb-1">Top Picks</div>
              <h2 className="font-display text-3xl font-bold text-bark-800">Latest Reviews</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURED_REVIEWS.map((review) => (
              <Link key={review.slug} href={`/review/${review.slug}`}
                className="group bg-white rounded-2xl border border-cream-300 overflow-hidden shadow-sm hover:shadow-lg transition-all">
                <div className="bg-bark-700 text-cream-200 px-4 py-2 flex items-center justify-between text-xs">
                  <span className="font-mono uppercase tracking-wider">{review.category}</span>
                  <span className="flex items-center gap-1 text-saffron-400">
                    <Star size={11} fill="currentColor" /> {review.rating}
                  </span>
                </div>
                <div className="p-5">
                  <div className="text-3xl mb-3">{review.icon}</div>
                  <h3 className="font-display text-lg font-bold text-bark-800 group-hover:text-terracotta-500 transition-colors mb-2 leading-snug">
                    {review.title}
                  </h3>
                  <p className="text-sm text-bark-500 leading-relaxed mb-4">{review.excerpt}</p>
                  <span className="text-xs font-bold text-terracotta-500 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read Full Review <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TOP PICKS BANNER ─── */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="bg-bark-800 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: "radial-gradient(ellipse at 30% 50%, #E8932A 0%, transparent 60%)",
          }} />
          <div className="relative">
            <div className="text-4xl mb-4">🏆</div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-cream-100 mb-3">
              Find the Best Kitchen Appliance for Your Budget
            </h2>
            <p className="text-bark-300 mb-6 max-w-xl mx-auto text-sm leading-relaxed">
              We break every category into budget, mid-range, and premium picks so you never overspend or underbuy.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Under ₹2,000", "₹2,000–₹5,000", "₹5,000+"].map((range) => (
                <Link key={range} href="/blog"
                  className="bg-terracotta-500 hover:bg-terracotta-400 text-white font-semibold py-2.5 px-5 rounded-xl text-sm transition-colors">
                  {range}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST SIGNALS ─── */}
      <section className="bg-cream-200 py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-bark-800 mb-2">
              Why Trust Our Reviews?
            </h2>
            <p className="text-bark-500 text-sm">We have one job: help you buy the right kitchen appliance.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_SIGNALS.map((signal) => (
              <div key={signal.title} className="bg-white rounded-2xl p-5 border border-cream-300 shadow-sm">
                <div className="text-2xl mb-3">{signal.icon}</div>
                <h3 className="font-display font-bold text-bark-800 mb-2">{signal.title}</h3>
                <p className="text-sm text-bark-500 leading-relaxed">{signal.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER ─── */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-3xl mb-4">📬</div>
          <h2 className="font-display text-2xl font-bold text-bark-800 mb-2">
            Kitchen Deals & Reviews — Straight to Your Inbox
          </h2>
          <p className="text-bark-500 text-sm mb-6">
            Get notified when we publish new reviews, buying guides, and exclusive deals during Great Indian Festival & Diwali sales.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 border border-cream-300 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-400 placeholder:text-bark-300"
            />
            <button type="submit"
              className="bg-terracotta-500 hover:bg-terracotta-400 text-white font-bold py-3 px-6 rounded-xl transition-colors text-sm whitespace-nowrap">
              Subscribe
            </button>
          </form>
          <p className="text-xs text-bark-400 mt-3">No spam. Unsubscribe any time.</p>
        </div>
      </section>
    </div>
  );
}

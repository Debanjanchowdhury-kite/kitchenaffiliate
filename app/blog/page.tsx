import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kitchen Buying Guides & Reviews",
  description: "In-depth buying guides for Indian kitchen appliances — mixer grinders, pressure cookers, air fryers and more.",
};

const GUIDES = [
  { title: "How to Choose a Mixer Grinder for Indian Cooking", slug: "how-to-choose-mixer-grinder-india", category: "Mixer Grinder", readTime: 8, icon: "🌀" },
  { title: "Induction Cooktop vs Gas Stove: Which is Better for Indian Cooking?", slug: "induction-vs-gas-stove-india", category: "Induction Cooktop", readTime: 7, icon: "⚡" },
  { title: "Air Fryer Buying Guide India 2026: Everything You Need to Know", slug: "air-fryer-buying-guide-india", category: "Air Fryer", readTime: 10, icon: "🔥" },
  { title: "Hawkins vs Prestige Pressure Cooker: The Definitive Comparison", slug: "hawkins-vs-prestige-pressure-cooker", category: "Pressure Cooker", readTime: 9, icon: "♨️" },
  { title: "RO vs UV vs UF Water Purifier: Which One Do You Need?", slug: "ro-vs-uv-vs-uf-water-purifier-india", category: "Water Purifier", readTime: 8, icon: "💧" },
  { title: "Complete Indian Kitchen Appliances Checklist for New Homes", slug: "indian-kitchen-appliances-checklist", category: "General", readTime: 12, icon: "🏠" },
];

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-10">
        <div className="text-xs text-terracotta-500 font-mono uppercase tracking-widest mb-2">Resources</div>
        <h1 className="font-display text-4xl font-bold text-bark-800 mb-3">Buying Guides</h1>
        <p className="text-bark-500 max-w-xl">
          Deep-dive guides to help you make smarter kitchen appliance decisions — no jargon, no fluff.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {GUIDES.map((guide) => (
          <Link key={guide.slug} href={`/blog/${guide.slug}`}
            className="group bg-white rounded-2xl border border-cream-300 p-6 shadow-sm hover:shadow-md transition-all flex gap-4">
            <div className="w-12 h-12 bg-cream-200 rounded-xl flex items-center justify-center text-2xl shrink-0">
              {guide.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-terracotta-500 font-mono uppercase tracking-wider mb-1">{guide.category}</div>
              <h2 className="font-display font-bold text-bark-800 group-hover:text-terracotta-500 transition-colors leading-snug mb-2">
                {guide.title}
              </h2>
              <div className="flex items-center gap-3 text-xs text-bark-400">
                <span>📖 {guide.readTime} min read</span>
                <ArrowRight size={12} className="text-terracotta-400" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

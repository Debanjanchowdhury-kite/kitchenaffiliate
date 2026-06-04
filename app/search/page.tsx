import { Metadata } from "next";
import { CATEGORIES } from "@/data/categories";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Search",
  description: "Search kitchen appliance reviews and buying guides",
};

export default function SearchPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-display text-3xl font-bold text-bark-800 mb-6">Search Reviews</h1>
      <div className="mb-8">
        <input type="search" placeholder="Search mixer grinders, pressure cookers, air fryers..."
          className="w-full border-2 border-cream-300 bg-white rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta-400 focus:border-transparent" />
      </div>
      <div>
        <h2 className="font-display text-xl font-bold text-bark-800 mb-4">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {CATEGORIES.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`}
              className="flex items-center gap-3 bg-white border border-cream-300 rounded-xl p-3 hover:bg-cream-100 transition-colors">
              <span className="text-xl">{cat.icon}</span>
              <span className="text-sm font-semibold text-bark-700">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, Search, ChefHat } from "lucide-react";
import { SITE_CONFIG } from "@/lib/affiliate";
import { CATEGORIES } from "@/data/categories";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-bark-800 text-cream-100 shadow-lg">
      {/* Top bar */}
      <div className="border-b border-bark-700">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between text-xs text-bark-300">
          <span>🇮🇳 Independent reviews for Indian kitchens — no sponsored content</span>
          <span className="hidden sm:block">Updated June 2026</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-terracotta-500 rounded-lg flex items-center justify-center group-hover:bg-terracotta-400 transition-colors">
            <ChefHat size={20} className="text-cream-100" />
          </div>
          <div>
            <span className="font-display text-xl font-bold text-cream-100 block leading-none">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[10px] text-bark-300 font-body tracking-widest uppercase">
              Kitchen Reviews
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          <Link href="/category/mixer-grinder" className="px-3 py-2 text-sm text-bark-200 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors">
            Mixer Grinders
          </Link>
          <Link href="/category/pressure-cooker" className="px-3 py-2 text-sm text-bark-200 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors">
            Pressure Cookers
          </Link>
          <Link href="/category/air-fryer" className="px-3 py-2 text-sm text-bark-200 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors">
            Air Fryers
          </Link>
          <div className="relative group">
            <button className="px-3 py-2 text-sm text-bark-200 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors flex items-center gap-1">
              All Categories
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className="absolute top-full left-0 mt-1 w-56 bg-bark-800 border border-bark-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              {CATEGORIES.map((cat) => (
                <Link key={cat.slug} href={`/category/${cat.slug}`}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-bark-200 hover:text-cream-100 hover:bg-bark-700 transition-colors first:rounded-t-lg last:rounded-b-lg">
                  <span>{cat.icon}</span>
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/blog" className="px-3 py-2 text-sm text-bark-200 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors">
            Guides
          </Link>
        </nav>

        {/* Search + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link href="/search" className="p-2 text-bark-300 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors">
            <Search size={18} />
          </Link>
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-bark-300 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-bark-700 bg-bark-800">
          <div className="px-4 py-3 space-y-1">
            {CATEGORIES.map((cat) => (
              <Link key={cat.slug} href={`/category/${cat.slug}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-bark-200 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors">
                <span>{cat.icon}</span>
                {cat.name}
              </Link>
            ))}
            <Link href="/blog" onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 text-sm text-bark-200 hover:text-cream-100 hover:bg-bark-700 rounded-md transition-colors">
              📖 Buying Guides
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

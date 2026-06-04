import Link from "next/link";
import { ChefHat } from "lucide-react";
import { SITE_CONFIG, AFFILIATE_DISCLOSURE } from "@/lib/affiliate";
import { CATEGORIES } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="bg-bark-800 text-bark-200 mt-16">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-terracotta-500 rounded-lg flex items-center justify-center">
              <ChefHat size={20} className="text-cream-100" />
            </div>
            <span className="font-display text-xl text-cream-100 font-bold">{SITE_CONFIG.name}</span>
          </Link>
          <p className="text-sm text-bark-300 leading-relaxed mb-4">
            Honest, independent kitchen appliance reviews for Indian homes. No brand sponsorships. No paid placements.
          </p>
          <p className="text-xs text-bark-400">
            Based in India 🇮🇳 | Amazon.in Associates
          </p>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-cream-100 font-semibold mb-4 text-sm uppercase tracking-wider">
            Product Reviews
          </h3>
          <ul className="space-y-2">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <li key={cat.slug}>
                <Link href={`/category/${cat.slug}`}
                  className="text-sm text-bark-300 hover:text-cream-100 transition-colors flex items-center gap-2">
                  <span>{cat.icon}</span> {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* More categories */}
        <div>
          <h3 className="text-cream-100 font-semibold mb-4 text-sm uppercase tracking-wider">
            More Reviews
          </h3>
          <ul className="space-y-2">
            {CATEGORIES.slice(6).map((cat) => (
              <li key={cat.slug}>
                <Link href={`/category/${cat.slug}`}
                  className="text-sm text-bark-300 hover:text-cream-100 transition-colors flex items-center gap-2">
                  <span>{cat.icon}</span> {cat.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" className="text-sm text-bark-300 hover:text-cream-100 transition-colors flex items-center gap-2">
                📖 Buying Guides
              </Link>
            </li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h3 className="text-cream-100 font-semibold mb-4 text-sm uppercase tracking-wider">
            About
          </h3>
          <ul className="space-y-2">
            {[
              { label: "About Us", href: "/about" },
              { label: "How We Review", href: "/how-we-review" },
              { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Contact Us", href: "/contact" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href}
                  className="text-sm text-bark-300 hover:text-cream-100 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Disclosure + copyright */}
      <div className="border-t border-bark-700">
        <div className="max-w-7xl mx-auto px-4 py-5 space-y-2">
          <p className="text-xs text-bark-400 leading-relaxed">
            <strong className="text-bark-300">Affiliate Disclosure:</strong> {AFFILIATE_DISCLOSURE}
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-1">
            <p className="text-xs text-bark-400">
              © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
            </p>
            <p className="text-xs text-bark-400">
              As an Amazon Associate we earn from qualifying purchases.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/affiliate";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return {};
  return {
    title: `Best ${cat.name} in India 2026`,
    description: cat.description,
    openGraph: { title: `Best ${cat.name} in India | ${SITE_CONFIG.name}`, description: cat.description },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-xs text-bark-400 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-terracotta-500 transition-colors">Home</Link>
        <span>/</span>
        <span className="text-bark-600">{cat.name}</span>
      </nav>

      {/* Header */}
      <div className="bg-bark-800 text-cream-100 rounded-3xl p-8 sm:p-12 mb-10 relative overflow-hidden">
        <div className="absolute top-6 right-8 text-6xl opacity-20">{cat.icon}</div>
        <div className="text-4xl mb-4">{cat.icon}</div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-3">
          Best {cat.name} in India 2026
        </h1>
        <p className="text-bark-300 max-w-2xl leading-relaxed">{cat.description}</p>
        <div className="mt-4 inline-flex items-center gap-2 bg-terracotta-500/20 text-terracotta-300 text-xs font-mono px-3 py-1 rounded-full">
          Amazon.in Commission: {cat.commission}
        </div>
      </div>

      {/* Reviews list placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[1, 2, 3].map((i) => (
          <Link key={i} href={`/review/best-${cat.slug}-india`}
            className="bg-white rounded-2xl border border-cream-300 p-6 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-cream-200 rounded-xl flex items-center justify-center text-2xl shrink-0">
                {cat.icon}
              </div>
              <div className="flex-1">
                <div className="text-xs text-bark-400 font-mono uppercase tracking-wider mb-1">Review Guide</div>
                <h2 className="font-display font-bold text-bark-800 group-hover:text-terracotta-500 transition-colors leading-snug">
                  Best {cat.name} in India {2025 + i} — Top {3 + i} Picks
                </h2>
                <div className="flex items-center gap-1 mt-2 text-saffron-400 text-sm">
                  ★★★★★ <span className="text-bark-400 text-xs ml-1">Detailed Review</span>
                </div>
                <p className="text-xs text-bark-500 mt-2">
                  In-depth comparison with specs, pros, cons and honest verdict.
                </p>
              </div>
              <ArrowRight size={16} className="text-bark-300 group-hover:text-terracotta-500 shrink-0 mt-1 transition-colors" />
            </div>
          </Link>
        ))}
      </div>

      {/* Other categories */}
      <div className="mt-14">
        <h2 className="font-display text-2xl font-bold text-bark-800 mb-5">Browse Other Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
          {CATEGORIES.filter((c) => c.slug !== slug).map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`}
              className="group bg-white hover:bg-terracotta-500 border border-cream-300 rounded-xl p-3 text-center transition-all shadow-sm">
              <div className="text-2xl mb-1">{c.icon}</div>
              <div className="text-xs font-semibold text-bark-700 group-hover:text-white transition-colors leading-tight">
                {c.name}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

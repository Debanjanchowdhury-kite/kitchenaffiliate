import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, RefreshCw } from "lucide-react";
import { getReviewBySlug, getAllReviewSlugs } from "@/lib/content";
import ComparisonTable from "@/components/affiliate/ComparisonTable";
import FAQAccordion from "@/components/content/FAQAccordion";
import VerdictBox from "@/components/content/VerdictBox";
import ProductCard from "@/components/ui/ProductCard";
import { ArticleJsonLd, FAQJsonLd, ProductJsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG, AFFILIATE_DISCLOSURE } from "@/lib/affiliate";
import { formatDate } from "@/lib/utils";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllReviewSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const review = await getReviewBySlug(slug);
  if (!review) return {};
  return {
    title: review.frontmatter.title,
    description: review.frontmatter.description,
    keywords: review.frontmatter.keywords,
    openGraph: {
      title: review.frontmatter.title,
      description: review.frontmatter.description,
      url: `${SITE_CONFIG.url}/review/${slug}`,
      type: "article",
      publishedTime: review.frontmatter.date,
    },
  };
}

const SAMPLE_FAQS = [
  {
    question: "Which brand of mixer grinder is best in India?",
    answer: "Preethi, Sujata, and Bosch consistently top our tests. For everyday home use, Preethi Blue Leaf offers the best balance of performance and price. For heavy-duty dosa/idli batter, Sujata Dynamix is unmatched.",
  },
  {
    question: "What wattage mixer grinder should I buy for Indian cooking?",
    answer: "750W is ideal for most Indian kitchens. It handles dry masala, wet chutneys, and light batter grinding efficiently. If you make large quantities of idli/dosa batter frequently, go for 900W–1000W.",
  },
  {
    question: "Is a BLDC motor mixer grinder worth the extra cost?",
    answer: "If you spending above ₹5,000, yes. BLDC motors consume 40–50% less electricity while delivering equivalent or better torque. The Atomberg Zenova is our top BLDC pick.",
  },
];

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params;
  const review = await getReviewBySlug(slug);
  if (!review) notFound();

  const { frontmatter, content } = review;
  const winner =
    frontmatter.products.find((p) => p.id === frontmatter.winner) ||
    frontmatter.products[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <ArticleJsonLd
        title={frontmatter.title}
        description={frontmatter.description}
        url={`${SITE_CONFIG.url}/review/${slug}`}
        datePublished={frontmatter.date}
        dateModified={frontmatter.updatedDate}
        authorName={frontmatter.author}
      />
      {winner && (
        <ProductJsonLd
          name={winner.name}
          description={winner.verdict}
          rating={winner.rating}
          price={winner.price}
          asin={winner.asin}
        />
      )}
      <FAQJsonLd faqs={SAMPLE_FAQS} />

      {/* Breadcrumb */}
      <nav className="text-xs text-bark-400 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-terracotta-500 transition-colors">Home</Link>
        <span>/</span>
        <Link
          href={`/category/${frontmatter.category.toLowerCase().replace(/\s+/g, "-")}`}
          className="hover:text-terracotta-500 transition-colors"
        >
          {frontmatter.category}
        </Link>
        <span>/</span>
        <span className="text-bark-600 truncate max-w-[200px]">{frontmatter.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        {/* Main content */}
        <div>
          <div className="mb-8">
            <span className="inline-block bg-terracotta-100 text-terracotta-600 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              {frontmatter.category}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-bark-800 mb-4 leading-tight">
              {frontmatter.title}
            </h1>
            <p className="text-bark-500 text-lg leading-relaxed mb-4">
              {frontmatter.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-bark-400">
              <span className="flex items-center gap-1">
                <Clock size={12} /> Published {formatDate(frontmatter.date)}
              </span>
              {frontmatter.updatedDate && (
                <span className="flex items-center gap-1">
                  <RefreshCw size={12} /> Updated {formatDate(frontmatter.updatedDate)}
                </span>
              )}
              <span>By {frontmatter.author}</span>
            </div>
          </div>

          {/* Affiliate disclosure */}
          <div className="bg-cream-200 border border-cream-300 rounded-xl p-4 text-xs text-bark-500 mb-6">
            <strong className="text-bark-600">Disclosure:</strong> {AFFILIATE_DISCLOSURE}
          </div>

          {/* Comparison table */}
          <ComparisonTable
            products={frontmatter.products}
            title={`${frontmatter.category} Comparison`}
          />

          {/* Winner verdict */}
          {winner && (
            <VerdictBox
              productName={winner.name}
              rating={winner.rating}
              asin={winner.asin}
              verdict={winner.verdict}
              price={winner.price}
            />
          )}

          {/* Rendered markdown content */}
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: content }}
          />

          {/* FAQ */}
          <FAQAccordion faqs={SAMPLE_FAQS} />

          {/* Product cards */}
          <h2 className="font-display text-2xl font-bold text-bark-800 mt-10 mb-5">
            Our Top Picks at a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {frontmatter.products.map((product) => (
              <ProductCard key={product.id} product={product} reviewSlug={slug} />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            {winner && (
              <div className="bg-bark-800 text-cream-100 rounded-2xl p-5">
                <div className="text-xs text-bark-300 font-mono uppercase tracking-wider mb-2">
                  Our Top Pick
                </div>
                <div className="font-display font-bold text-lg mb-1">{winner.name}</div>
                <div className="text-saffron-400 text-sm mb-3">★ {winner.rating}/5</div>
                <p className="text-bark-300 text-xs mb-4 leading-relaxed">{winner.verdict}</p>
                <a
                  href={`https://www.amazon.in/dp/${winner.asin}?tag=${SITE_CONFIG.amazonTag}`}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="w-full flex justify-center bg-saffron-400 hover:bg-saffron-300 text-bark-800 font-bold py-2.5 px-4 rounded-xl text-sm transition-colors"
                >
                  Check Price →
                </a>
              </div>
            )}

            <div className="bg-white border border-cream-300 rounded-2xl p-4">
              <div className="text-xs text-bark-400 uppercase tracking-wider font-semibold mb-3">
                All Picks
              </div>
              <div className="space-y-3">
                {frontmatter.products.map((p) => (
                  <div key={p.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-cream-200 rounded-lg flex items-center justify-center text-lg shrink-0">
                      🍳
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-bark-700 truncate">{p.name}</div>
                      <div className="text-xs text-bark-400 font-mono">
                        ₹{p.price.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <a
                      href={`https://www.amazon.in/dp/${p.asin}?tag=${SITE_CONFIG.amazonTag}`}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="text-xs bg-saffron-400 text-bark-800 font-bold py-1 px-2 rounded-lg shrink-0 hover:bg-saffron-300 transition-colors"
                    >
                      Buy
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

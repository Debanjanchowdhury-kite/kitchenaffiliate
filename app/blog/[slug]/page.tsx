import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogBySlug, getAllBlogSlugs } from "@/lib/content";
import { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/affiliate";
import { formatDate } from "@/lib/utils";
import { ArticleJsonLd } from "@/components/seo/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    keywords: post.frontmatter.keywords,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();

  const { frontmatter, content } = post;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <ArticleJsonLd
        title={frontmatter.title}
        description={frontmatter.description}
        url={`${SITE_CONFIG.url}/blog/${slug}`}
        datePublished={frontmatter.date}
        authorName={frontmatter.author}
      />
      <nav className="text-xs text-bark-400 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-terracotta-500">Home</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-terracotta-500">Guides</Link>
        <span>/</span>
        <span className="text-bark-600 truncate max-w-[200px]">{frontmatter.title}</span>
      </nav>
      <div className="mb-8">
        <span className="inline-block bg-terracotta-100 text-terracotta-600 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full mb-3">
          {frontmatter.category}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-bark-800 mb-4 leading-tight">
          {frontmatter.title}
        </h1>
        <p className="text-bark-500 text-lg leading-relaxed">{frontmatter.description}</p>
        <div className="flex gap-4 mt-3 text-xs text-bark-400">
          <span>{formatDate(frontmatter.date)}</span>
          <span>·</span>
          <span>{frontmatter.author}</span>
          {frontmatter.readTime && <><span>·</span><span>{frontmatter.readTime} min read</span></>}
        </div>
      </div>
      <div className="prose max-w-none">
        <div dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  );
}

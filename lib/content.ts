import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import { ReviewFrontmatter, BlogFrontmatter } from "@/types";

const REVIEWS_DIR = path.join(process.cwd(), "content", "reviews");
const BLOG_DIR = path.join(process.cwd(), "content", "blog");

async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark().use(remarkHtml, { sanitize: false }).process(markdown);
  return result.toString();
}

export function getAllReviewSlugs(): string[] {
  if (!fs.existsSync(REVIEWS_DIR)) return [];
  return fs
    .readdirSync(REVIEWS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.(mdx|md)$/, ""));
}

export async function getReviewBySlug(slug: string) {
  const mdxPath = path.join(REVIEWS_DIR, `${slug}.mdx`);
  const mdPath = path.join(REVIEWS_DIR, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const htmlContent = await markdownToHtml(content);

  return {
    frontmatter: data as ReviewFrontmatter,
    content: htmlContent,
    slug,
  };
}

export function getAllBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.(mdx|md)$/, ""));
}

export async function getBlogBySlug(slug: string) {
  const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const mdPath = path.join(BLOG_DIR, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const htmlContent = await markdownToHtml(content);

  return {
    frontmatter: data as BlogFrontmatter,
    content: htmlContent,
    slug,
  };
}

export async function getAllReviews() {
  const slugs = getAllReviewSlugs();
  const reviews = await Promise.all(slugs.map(getReviewBySlug));
  return reviews
    .filter(Boolean)
    .sort(
      (a, b) =>
        new Date(b!.frontmatter.date).getTime() -
        new Date(a!.frontmatter.date).getTime()
    );
}

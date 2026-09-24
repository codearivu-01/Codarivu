import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  displayDate: string;
  readTime: string;
  excerpt: string;
};

const postsDir = path.join(process.cwd(), "content/posts");

function parseFile(filename: string): PostMeta | null {
  if (!filename.endsWith(".mdx")) return null;
  const raw = fs.readFileSync(path.join(postsDir, filename), "utf8");
  const { data } = matter(raw);
  const slug = filename.replace(/\.mdx$/, "");
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    category: String(data.category ?? "Blog"),
    date: String(data.date ?? ""),
    displayDate: String(data.displayDate ?? data.date ?? ""),
    readTime: String(data.readTime ?? ""),
    excerpt: String(data.excerpt ?? data.description ?? ""),
  };
}

export function getAllPostMeta(): PostMeta[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs.readdirSync(postsDir)
    .map(parseFile)
    .filter((p): p is PostMeta => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

const SLUG_RE = /^[a-z0-9-]+$/;

export function getPostMeta(slug: string): PostMeta | null {
  if (!SLUG_RE.test(slug)) return null;
  const file = path.join(postsDir, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  return parseFile(`${slug}.mdx`);
}

export function getPostSlugs(): string[] {
  return getAllPostMeta().map((p) => p.slug);
}

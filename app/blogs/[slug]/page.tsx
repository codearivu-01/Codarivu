import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostMeta, getPostSlugs } from "@/lib/posts";
import * as AiAgents from "@/content/posts/ai-agents.mdx";

const REGISTRY: Record<string, React.ComponentType> = {
  "ai-agents": AiAgents.default,
};

for (const s of getPostSlugs()) {
  if (!(s in REGISTRY)) {
    throw new Error(`Missing REGISTRY entry for post "${s}"`);
  }
}

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) return { title: "Post not found" };
  const url = `/blogs/${slug}/`;
  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      siteName: "Codarivu",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/og.png"],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostMeta(slug);
  const Component = REGISTRY[slug];

  if (!post || !Component) notFound();

  const Body = Component;

  return (
    <div className="post-page">
      <main>
        <header className="post-hero">
          <span className="category-pill">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="post-meta">
            <time dateTime={post.date}>{post.displayDate}</time> · {post.readTime}
          </p>
          <div className="hero-illustration" aria-hidden="true">
            <svg viewBox="0 0 640 260" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="40" y="90" width="140" height="80" rx="16" fill="rgba(102,126,234,0.12)" stroke="#667eea" strokeWidth="2"/>
              <text x="110" y="125" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="600" fontFamily="Inter, sans-serif">Plan</text>
              <text x="110" y="150" textAnchor="middle" fill="#b4b4c8" fontSize="12" fontFamily="Inter, sans-serif">set goals, pick steps</text>
              <path d="M188 130 C220 130 230 70 270 70" stroke="#667eea" strokeWidth="2.5" fill="none"/>
              <polygon points="270,65 282,70 270,78" fill="#667eea"/>
              <rect x="290" y="30" width="140" height="80" rx="16" fill="rgba(245,87,108,0.12)" stroke="#f5576c" strokeWidth="2"/>
              <text x="360" y="65" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="600" fontFamily="Inter, sans-serif">Act</text>
              <text x="360" y="90" textAnchor="middle" fill="#b4b4c8" fontSize="12" fontFamily="Inter, sans-serif">call tools, write code</text>
              <path d="M438 70 C480 70 500 130 530 130" stroke="#f093fb" strokeWidth="2.5" fill="none"/>
              <polygon points="530,125 542,130 530,138" fill="#f093fb"/>
              <rect x="460" y="90" width="140" height="80" rx="16" fill="rgba(115,75,162,0.15)" stroke="#764ba2" strokeWidth="2"/>
              <text x="530" y="125" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="600" fontFamily="Inter, sans-serif">Observe</text>
              <text x="530" y="150" textAnchor="middle" fill="#b4b4c8" fontSize="12" fontFamily="Inter, sans-serif">read the result</text>
              <path d="M530 178 C530 230 110 230 110 178" stroke="#667eea" strokeWidth="2" strokeDasharray="6 5" fill="none"/>
              <polygon points="105,186 110,174 118,184" fill="#667eea"/>
              <text x="320" y="248" textAnchor="middle" fill="#b4b4c8" fontSize="13" fontFamily="Inter, sans-serif">repeat until goal met</text>
              <circle cx="360" cy="130" r="28" fill="rgba(10,10,15,0.85)" stroke="#667eea" strokeWidth="2"/>
              <text x="360" y="136" textAnchor="middle" fill="#667eea" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">LLM</text>
              <path d="M360 102 V110" stroke="#667eea" strokeWidth="2"/>
              <path d="M360 150 V158" stroke="#667eea" strokeWidth="2"/>
            </svg>
          </div>
        </header>

        <article className="post-content">
          <Body />
          <div className="post-close">
            <Link href="/blogs">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              More articles on the blog
            </Link>
          </div>
        </article>
      </main>

      <footer className="blog-footer">
        <Link href="/">← Back to Codarivu home</Link>
      </footer>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostMeta } from "@/lib/posts";
import { FeaturedCard, GhostCard } from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles from Codarivu on AI agents, tools, and building beyond 0s and 1s.",
  alternates: {
    canonical: "/blogs/",
  },
  openGraph: {
    type: "website",
    siteName: "Codarivu",
    title: "Blog | Codarivu",
    description:
      "Articles from Codarivu on AI agents, tools, and building beyond 0s and 1s.",
    url: "/blogs/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Codarivu Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Codarivu",
    description:
      "Articles from Codarivu on AI agents, tools, and building beyond 0s and 1s.",
    images: ["/og.png"],
  },
};

const GHOST_HINTS = [
  "Next deep-dive on AI tooling",
  "Notes from the build",
  "More soon",
];

export default function BlogsPage() {
  const posts = getAllPostMeta();
  const featured = posts[0];
  const ghostCount = Math.max(0, 3 - posts.length);

  return (
    <div className="blog-page">
      <main>
        <header className="blog-hero">
          <h1>Blog</h1>
          <p className="tagline">Beyond 0s and 1s</p>
          <div className="description">
            <p>
              Insights on <span className="highlight">AI agents</span>, developer{" "}
              <span className="highlight">tools</span>, and what it means to keep{" "}
              <span className="highlight">building</span> — written for curious minds.
            </p>
          </div>
        </header>

        <section className="blog-grid" aria-label="Posts">
          {featured ? <FeaturedCard post={featured} /> : null}
          {posts.slice(1, 3).map((p) => (
            <FeaturedCard key={p.slug} post={p} />
          ))}
          {Array.from({ length: ghostCount }).map((_, i) => (
            <GhostCard key={i} hint={GHOST_HINTS[i % GHOST_HINTS.length]} />
          ))}
        </section>
      </main>

      <footer className="blog-footer">
        <Link href="/">← Back to Codarivu home</Link>
      </footer>
    </div>
  );
}

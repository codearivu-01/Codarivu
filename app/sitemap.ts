import type { MetadataRoute } from "next";
import { getAllPostMeta } from "@/lib/posts";

export const dynamic = "force-static";

const SITE_URL = "https://codarivu.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostMeta();
  const now = new Date();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blogs/`,
      lastModified: posts[0] ? new Date(posts[0].date) : now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blogs/${post.slug}/`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

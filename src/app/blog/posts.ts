import { cache } from "react";

const site = "education";
const slugPattern = /^[a-z0-9][a-z0-9-]*$/;

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  published: boolean;
  sites: string[];
  content: (
    | { type: "paragraph" | "heading" | "quote"; text: string }
    | { type: "list"; items: string[] }
    | { type: "image"; url: string; text: string }
  )[];
};

function isPublishedHere(post: unknown): post is Post {
  if (!post || typeof post !== "object") return false;
  const candidate = post as Partial<Post>;
  return (
    candidate.published === true &&
    Array.isArray(candidate.sites) && candidate.sites.includes(site) &&
    typeof candidate.title === "string" &&
    typeof candidate.slug === "string" && slugPattern.test(candidate.slug)
  );
}

async function requestPosts(slug?: string): Promise<unknown> {
  const origin = process.env.THINKLY_BLOG_API_URL ||
    (process.env.NODE_ENV === "development"
      ? "http://localhost:5000"
      : "https://thinkly-a35c.onrender.com");
  const url = new URL(slug ? `/api/posts/${encodeURIComponent(slug)}` : "/api/posts", origin);
  url.searchParams.set("site", site);
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  if (slug && response.status === 404) return null;
  if (!response.ok) throw new Error(`Thinkly blog API returned ${response.status}`);
  return response.json();
}

export async function getPosts() {
  const posts = await requestPosts();
  if (!Array.isArray(posts)) throw new Error("Invalid Thinkly blog feed");
  return posts.filter(isPublishedHere);
}

export const getPost = cache(async (slug: string) => {
  if (!slugPattern.test(slug)) return null;
  const post = await requestPosts(slug);
  return isPublishedHere(post) && post.slug === slug ? post : null;
});

export function imageUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value, "https://thinklyedu.com");
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

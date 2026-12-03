import { posts, SITE } from "@/lib/posts";
export default function sitemap() {
  const pages = ["", "/blog", "/posts", "/about", "/contact", "/privacy"].map((p) => ({ url: SITE.url + p }));
  return [...pages, ...posts.map((p) => ({ url: `${SITE.url}/posts/${p.slug}`, lastModified: p.date }))];
}

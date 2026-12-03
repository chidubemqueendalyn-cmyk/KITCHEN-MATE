import Link from "next/link";
import PostCard from "@/components/PostCard";
import { posts, categories } from "@/lib/posts";
export const metadata = { title: "Blog", description: "All KITCHEN-MATE recipes in a pin-board layout." };

export default async function Blog({ searchParams }) {
  const { category = "All" } = await searchParams;
  const list = category === "All" ? posts : posts.filter((p) => p.category === category);
  return (
    <section className="wrap">
      <h1>The recipe board</h1>
      <div className="chips" role="list">
        {categories.map((c) => (
          <Link key={c} role="listitem" href={c === "All" ? "/blog" : `/blog?category=${c}`} className={`chip ${c === category ? "on" : ""}`} aria-current={c === category}>{c}</Link>
        ))}
      </div>
      {list.length ? <div className="masonry">{list.map((p) => <PostCard key={p.slug} post={p} />)}</div> : <p>No recipes in this category yet.</p>}
    </section>
  );
}

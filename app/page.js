import Link from "next/link";
import Utensil from "@/components/Utensil";
import PostCard from "@/components/PostCard";
import { posts } from "@/lib/posts";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="rail" aria-hidden="true">
          {["whisk", "ladle", "spoon", "pin", "pot"].map((u, i) => (
            <div key={u} className="hang" style={{ "--i": i }}><Utensil name={u} size={96} /></div>
          ))}
        </div>
        <h1>Cook the dish. Learn where it comes from.</h1>
        <p>Home-kitchen recipes for meals and confectionery, with every ingredient, every prep step, and the tribe that first made the dish.</p>
        <div className="actions"><Link className="btn" href="/blog">Browse recipes</Link><Link className="btn ghost" href="/about">Meet your kitchen mate</Link></div>
      </section>
      <section className="wrap">
        <h2>Fresh from the kitchen</h2>
        <div className="masonry">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>
    </>
  );
}

import Link from "next/link";
import Image from "next/image";
import Utensil from "./Utensil";
export default function PostCard({ post }) {
  return (
    <article className="card">
      <Link href={`/posts/${post.slug}`} aria-label={`Read recipe: ${post.title}`}>
        <div className={`card-art ${post.tone}`} style={{ height: post.h }}>
          {post.image ? (
            <Image src={post.image} alt={post.title} fill sizes="(max-width: 700px) 100vw, 33vw" className="cover" />
          ) : (
            <Utensil name={post.icon} size={Math.min(150, post.h - 80)} />
          )}
          <span className="tag">{post.category}</span>
        </div>
        <div className="card-body">
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <p className="meta">{post.tribe} people, {post.time}</p>
        </div>
      </Link>
    </article>
  );
}

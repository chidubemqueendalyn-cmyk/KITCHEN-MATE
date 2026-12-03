import Link from "next/link";
import { posts } from "@/lib/posts";
export const metadata = { title: "Posts", description: "Every recipe, listed with its origin tribe, time and servings." };

export default function Posts() {
  return (
    <section className="wrap narrow">
      <h1>All posts</h1>
      <p>Every recipe in one list, with the people it comes from.</p>
      <div className="tablewrap">
        <table>
          <thead><tr><th scope="col">Recipe</th><th scope="col">Origin</th><th scope="col">Time</th><th scope="col">Serves</th></tr></thead>
          <tbody>
            {[...posts].sort((a, b) => b.date.localeCompare(a.date)).map((p) => (
              <tr key={p.slug}>
                <td><Link href={`/posts/${p.slug}`}>{p.title}</Link></td>
                <td>{p.tribe}</td><td>{p.time}</td><td>{p.serves}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

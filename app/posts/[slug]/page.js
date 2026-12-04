import { notFound } from "next/navigation";
import Link from "next/link";
import Utensil from "@/components/Utensil";
import { posts, getPost, SITE } from "@/lib/posts";
import Image from "next/image";

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/posts/${p.slug}` }, openGraph: { title: p.title, description: p.excerpt, type: "article" } };
}

export default async function Post({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Recipe", name: p.title, description: p.excerpt, datePublished: p.date,
    recipeCategory: p.category, recipeYield: `${p.serves} servings`, recipeIngredient: p.ingredients,
    recipeInstructions: p.steps.map((text) => ({ "@type": "HowToStep", text })), url: `${SITE.url}/posts/${p.slug}`,
  };
  return (
    <article className="wrap narrow post">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className={`post-art ${p.tone}`}>
        {p.image ? <Image src={p.image} alt={p.title} fill priority sizes="760px" className="cover" /> : <Utensil name={p.icon} size={140} />}
      </div>
      <h1>{p.title}</h1>
      <p className="lead">{p.excerpt}</p>
      <dl className="facts">
        <div><dt>Origin</dt><dd>{p.tribe}</dd></div>
        <div><dt>Region</dt><dd>{p.region}</dd></div>
        <div><dt>Total time</dt><dd>{p.time}</dd></div>
        <div><dt>Serves</dt><dd>{p.serves}</dd></div>
      </dl>
      <h2>Ingredients you need</h2>
      <ul className="ticks">{p.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
      <h2>Preparing the ingredients</h2>
      <ol>{p.prep.map((s) => <li key={s}>{s}</li>)}</ol>
      <h2>Preparing the meal</h2>
      <ol>{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <aside className="origin">
        <h2>The people behind the dish</h2>
        <p>{p.tribeStory}</p>
      </aside>
      <p><Link href="/blog" className="btn ghost">Back to all recipes</Link></p>
    </article>
  );
}

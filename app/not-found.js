import Link from "next/link";
export default function NotFound() {
  return (<section className="wrap narrow"><h1>Recipe not found</h1><p>This page is not on the menu. Try the full list.</p><Link className="btn" href="/blog">Go to the blog</Link></section>);
}

import Utensil from "@/components/Utensil";
export const metadata = { title: "About Me", description: "Meet the cook behind KITCHEN-MATE." };
export default function About() {
  return (
    <section className="wrap narrow">
      <div className="post-art green"><Utensil name="whisk" size={130} /></div>
      <h1>About me</h1>
      <p>Hi, I am your kitchen mate. KITCHEN-MATE is my personal notebook of meals and confectionery, written down so anyone can cook them at home.</p>
      <p>Every post lists the ingredients, how to prepare them, and how to cook the meal, step by step. I also trace each dish back to the tribe that first made it, because food is the easiest way to learn about a people.</p>
      <p>Edit this page with your own story, photo and favourite dishes.</p>
    </section>
  );
}

import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/posts";
export const metadata = { title: "Contact", description: "Send a question, recipe request or collaboration idea." };
export default function Contact() {
  return (
    <section className="wrap narrow">
      <h1>Contact</h1>
      <p>Request a recipe, correct a detail about a dish&apos;s origin, or say hello. You can also write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      <ContactForm />
    </section>
  );
}

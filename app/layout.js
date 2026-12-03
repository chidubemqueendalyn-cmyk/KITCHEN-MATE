import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import Link from "next/link";
import { SITE } from "@/lib/posts";
import "./globals.css";

const heading = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-heading", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "KITCHEN-MATE | Meals, confectionery and the tribes behind them", template: "%s | KITCHEN-MATE" },
  description: "Step-by-step recipes with ingredients, preparation and cooking steps, and the story of the tribe each dish comes from.",
  openGraph: { siteName: "KITCHEN-MATE", type: "website" },
};

const nav = [["/", "Home"], ["/blog", "Blog"], ["/posts", "Posts"], ["/about", "About Me"], ["/contact", "Contact"]];

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <header className="header">
          <Link href="/" className="logo">KITCHEN-MATE</Link>
          <nav aria-label="Main">{nav.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        </header>
        <main id="main">{children}</main>
        <footer className="footer">
          <p className="logo">KITCHEN-MATE</p>
          <nav aria-label="Footer"><Link href="/privacy">Privacy Policy</Link><Link href="/contact">Contact</Link></nav>
          <p>&copy; {new Date().getFullYear()} KITCHEN-MATE. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}

import Link from "next/link";
import { contact, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-3xl leading-none">{site.name}</p>
          <p className="mt-1 text-sm text-muted">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <li><Link href="/products" className="hover:underline">Products</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
            {contact.instagram && (
              <li><a href={contact.instagram} className="hover:underline">Instagram</a></li>
            )}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

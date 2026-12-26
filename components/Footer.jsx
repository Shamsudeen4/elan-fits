import Link from "next/link";
import { contact, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-page flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-4xl leading-none">{site.name}</p>
          <p className="mt-2">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            <li><Link href="/women" className="hover:underline">Women</Link></li>
            <li><Link href="/men" className="hover:underline">Men</Link></li>
            <li><Link href="/products" className="hover:underline">All shoes</Link></li>
            <li><Link href="/about" className="hover:underline">Our story</Link></li>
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

import Image from "next/image";
import Link from "next/link";
import { SocialIcon } from "@/components/Icons";
import { contact, site, whatsappLink } from "@/lib/site";

const columns = [
  {
    title: "Shop",
    links: [["/women", "Women"], ["/men", "Men"], ["/unisex", "Unisex"], ["/products", "All shoes"]],
  },
  { title: "Elan Fits", links: [["/about", "Our story"], ["/contact", "Contact"]] },
];

export default function Footer() {
  const whatsapp = whatsappLink("Hello Elan Fits, I have a question.");
  return (
    <footer className="bg-ink text-paper">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr] lg:py-20">
        <Image src="/logo-white.svg" width={224} height={83} alt={`${site.name}, ${site.tagline.toLowerCase()}`} unoptimized className="w-56" />
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-xl font-bold">{title}</h2>
            <ul className="mt-3">
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-10 items-center hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="text-xl font-bold">Talk to us</h2>
          {whatsapp && (
            <>
              <p className="mb-5 mt-4">WhatsApp {contact.whatsapp}</p>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-light">Chat on WhatsApp</a>
            </>
          )}
          {contact.socials.length > 0 && (
            <ul className="mt-5">
              {contact.socials.map(({ label, handle, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-3 hover:underline">
                    <SocialIcon name={label} />
                    <span className="sr-only">{label}</span>
                    <span className="normal-case">@{handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-muted">
        <p className="container-page py-5 text-sm">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

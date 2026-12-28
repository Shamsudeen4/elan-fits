import Categories from "@/components/Categories";
import Collection from "@/components/Collection";
import Featured from "@/components/Featured";
import Hero from "@/components/Hero";
import HowToOrder from "@/components/HowToOrder";
import JsonLd from "@/components/JsonLd";
import Testimonials from "@/components/Testimonials";
import WhyUs from "@/components/WhyUs";
import { contact, site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const business = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/share/elan-fits.jpg`,
  description: site.description,
  sameAs: contact.socials.map(({ href }) => href),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: contact.whatsapp,
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={[business, website]} />
      <Hero />
      <Categories />
      <Featured />
      <WhyUs />
      <Collection />
      <HowToOrder />
      <Testimonials />
    </>
  );
}

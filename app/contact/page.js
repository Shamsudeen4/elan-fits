import Contact from "@/components/Contact";

export const metadata = {
  title: "Contact",
  description:
    "Chat with Elan Fits on WhatsApp to order handcrafted leather footwear or ask a question. Find us on Instagram and TikTok too.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact headingLevel="h1" />;
}

import { contact, whatsappLink } from "@/lib/site";

export default function Contact({ headingLevel: Heading = "h2" }) {
  const whatsapp = whatsappLink("Hello Elan Fits, I have a question.");
  const details = [
    contact.phone && {
      label: "Phone",
      text: contact.phone,
      href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
    },
    contact.email && {
      label: "Email",
      text: contact.email,
      href: `mailto:${contact.email}`,
    },
    contact.instagram && {
      label: "Instagram",
      text: "See our latest work",
      href: contact.instagram,
    },
    contact.location && { label: "Location", text: contact.location },
  ].filter(Boolean);
  const hasDetails = Boolean(whatsapp) || details.length > 0;

  return (
    <section className="bg-ink text-white">
      <div className="container-page py-16 lg:py-24">
        <Heading className="section-title">Contact us</Heading>
        <p className="mt-4 max-w-[60ch] text-lg">
          {hasDetails
            ? "Tell us the style and size you want, and we’ll take it from there."
            : "Online ordering is opening soon. Please check back for our contact details."}
        </p>
        {whatsapp && (
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-brand mt-8"
          >
            Chat on WhatsApp
          </a>
        )}
        {details.length > 0 && (
          <dl className="mt-10 flex flex-wrap gap-x-16 gap-y-6">
            {details.map(({ label, text, href }) => (
              <div key={label}>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1 break-words">
                  {href ? (
                    <a href={href} className="underline underline-offset-4">
                      {text}
                    </a>
                  ) : (
                    text
                  )}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

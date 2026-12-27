import { testimonials } from "@/lib/site";

// Orange and brown cards in a checkerboard, two to a row from md up.
const isBrand = (index) => index % 4 === 0 || index % 4 === 3;

export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="container-page py-14 lg:py-24">
      <h2 className="section-title">What Customers Say</h2>
      <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:gap-8">
        {testimonials.map(({ quote, name }, index) => (
          <li key={name} className="reveal">
            <figure
              className={`flex h-full flex-col justify-between gap-8 rounded-3xl p-7 lg:p-10 ${
                isBrand(index) ? "bg-brand" : "bg-ink text-paper"
              }`}
            >
              <blockquote className="text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
                “{quote}”
              </blockquote>
              <figcaption className="text-xl font-bold">{name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

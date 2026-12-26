import { testimonials } from "@/lib/site";

export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="container-page py-16 lg:py-24">
      <h2 className="section-title">What customers say</h2>
      <ul className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map(({ quote, name }) => (
          <li key={`${name}-${quote}`}>
            <figure>
              <blockquote className="font-display text-2xl leading-snug">“{quote}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">{name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

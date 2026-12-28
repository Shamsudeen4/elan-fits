import Image from "next/image";

export default function About({ headingLevel: Heading = "h2" }) {
  return (
    <section className="container-page grid items-center gap-10 py-6 md:grid-cols-[2fr_3fr] lg:gap-20 lg:py-10">
      <div className="flex max-w-[56ch] md:order-last flex-col gap-5 text-lg leading-relaxed">
        <Heading className="section-title">Our Story</Heading>
        <p>
          Elan Fits began after I dedicated four years to learning the craft of
          shoemaking — and I’m still continuously growing in my skills. On
          August 10th, 2023, I officially established my brand and named it{" "}
          <strong className="font-medium">ELAN FITS</strong>.
        </p>
        <p>
          At Elan Fits, we create a wide range of handcrafted footwear,
          including slides, platforms, sandals, and shoes for both men and
          women. Every piece is made with a commitment to using only
          high-quality leather and materials, ensuring durability, comfort, and
          timeless style.
        </p>
      </div>
      <Image
        src="/ceo-portrait.jpg"
        width={810}
        height={1013}
        preload
        sizes="(min-width: 768px) 40vw, 100vw"
        alt="The CEO of Elan Fits smiling, in a cream hijab and denim jacket"
        /* Sized from the screen height so the whole photo shows, and its space is kept while it loads. */
        className="mx-auto aspect-[4/5] h-auto w-[min(100%,max(16rem,calc((100svh-12.5rem)*0.8)))] rounded-3xl bg-mist object-cover md:mr-0"
      />
    </section>
  );
}

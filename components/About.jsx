import Image from "next/image";

export default function About({ headingLevel: Heading = "h2" }) {
  return (
    <section className="container-page grid items-center gap-10 py-16 md:grid-cols-2 lg:gap-24 lg:py-32">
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
        src="/salamah.jpg"
        width={960}
        height={1280}
        sizes="(min-width: 768px) 40vw, 100vw"
        alt="Woman in a white hijab and patterned top walking outdoors"
        className="mx-auto w-full max-w-2xl rounded-3xl"
      />
    </section>
  );
}

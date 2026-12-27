import Image from "next/image";
import Link from "next/link";

export default function WhyUs() {
  return (
    <section className="container-page grid items-stretch gap-6 py-14 md:grid-cols-2 lg:gap-8 lg:py-24">
      <div className="reveal flex flex-col items-start justify-center py-4 lg:pr-10">
        <h2 className="section-title">Why Choose Us?</h2>
        <p className="mt-5 text-lg leading-relaxed">
          Four years of learning the craft of shoemaking go into every pair. We use only
          high-quality leather and materials, for durability, comfort and timeless style.
        </p>
        <Link href="/about" className="btn btn-brand mt-7">Learn more</Link>
      </div>
      <div className="reveal relative aspect-[4/3] w-full self-center overflow-hidden rounded-3xl bg-mist">
        <Image
          src="/salamah.jpg"
          alt="The CEO of Elan Fits in a white hijab and patterned top walking outdoors"
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover object-[50%_55%]"
        />
      </div>
      <div className="reveal relative aspect-[4/3] w-full self-center overflow-hidden rounded-3xl bg-brand">
        <Image
          src="/products/woven-buckle-flat.webp"
          alt="Cream woven flats with dark brown trim"
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="scale-110 object-contain"
        />
      </div>
      <div className="reveal flex flex-col items-start justify-center rounded-3xl border-2 border-ink p-7 lg:p-12">
        <h2 className="section-title">New Arrivals</h2>
        <p className="mt-5 text-lg leading-relaxed">
          The newest pairs from our workbench. Pick your size, add them to your cart and
          send your order on WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/women" className="btn btn-brand">Shop women</Link>
          <Link href="/men" className="btn btn-ink">Shop men</Link>
        </div>
      </div>
    </section>
  );
}

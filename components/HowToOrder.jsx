const steps = [
  {
    title: "Choose size and quantity",
    text: "Pick them on the shoe you like. Want more than one style? Use the bag.",
  },
  {
    title: "Tap to order",
    text: "WhatsApp opens with your message already written. Just press send.",
  },
  {
    title: "Confirm with us",
    text: "We reply to confirm your order, sizing and delivery.",
  },
];

export default function HowToOrder() {
  return (
    <section className="bg-mist">
      <div className="container-page py-16 lg:py-20">
        <h2 className="section-title">How to order</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="flex gap-5">
              <span
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center bg-brand font-display text-3xl"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl">{title}</h3>
                <p className="mt-2 max-w-[40ch] text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

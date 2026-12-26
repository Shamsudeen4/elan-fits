const steps = [
  {
    title: "Fill your bag",
    text: "Add each pair you want, then enter the size and quantity.",
  },
  {
    title: "Send it on WhatsApp",
    text: "Your whole order is written out for you in one message.",
  },
  {
    title: "Confirm with us",
    text: "We reply to agree the price, sizing and delivery.",
  },
];

export default function HowToOrder() {
  return (
    <section className="bg-mist">
      <div className="container-page py-16 lg:py-20">
        <h2 className="section-title">How to order</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
          {steps.map(({ title, text }, index) => (
            <li key={title} className="border-t-2 border-brand pt-5">
              <h3 className="font-display text-2xl">
                {index + 1}. {title}
              </h3>
              <p className="mt-2 max-w-[40ch] text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

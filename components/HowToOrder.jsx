import { basketPath } from "@/components/Icons";
import { Fragment } from "react";

const icon = { width: 44, height: 44, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const steps = [
  { text: "Choose your shoe and size", path: "M2.500 15.500c0-1.500 1.500-2 3.500-2.300 2.500-.4 4.500-1.200 6.500-1.200 4 0 9 .8 9 3.500zM2.500 15.500V18h19v-2.500M7.500 13c.5-4 3-6 5.500-6s4 2.200 4.500 5.700M10.500 12.300 14.800 8" },
  { text: "Add it to your cart", path: basketPath },
  { text: "Send your order on WhatsApp", path: "M4 20l1.300-3.900A8 8 0 1 1 8.200 19zM8.500 11h7M8.500 14h4.500" },
];

export default function HowToOrder() {
  return (
    <section className="container-page pb-14 lg:pb-24">
      <h2 className="sr-only">How to order</h2>
      <ol className="reveal flex flex-col items-center gap-5 rounded-3xl bg-brand px-6 py-10 text-center md:flex-row md:justify-evenly">
        {steps.map(({ text, path }, index) => (
          <Fragment key={text}>
            {index > 0 && (
              <li aria-hidden="true" className="text-4xl leading-none max-md:rotate-90">→</li>
            )}
            <li className="flex max-w-[13rem] flex-col items-center gap-3 text-xl font-bold leading-tight">
              <svg {...icon}><path d={path} /></svg>
              {text}
            </li>
          </Fragment>
        ))}
      </ol>
    </section>
  );
}

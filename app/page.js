import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import HowToOrder from "@/components/HowToOrder";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Products />
      <HowToOrder />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
}

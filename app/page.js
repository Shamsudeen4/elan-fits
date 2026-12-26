import About from "@/components/About";
import Categories from "@/components/Categories";
import Contact from "@/components/Contact";
import Featured from "@/components/Featured";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Featured />
      <Categories />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
}

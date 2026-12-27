import Categories from "@/components/Categories";
import Collection from "@/components/Collection";
import Featured from "@/components/Featured";
import Hero from "@/components/Hero";
import HowToOrder from "@/components/HowToOrder";
import Testimonials from "@/components/Testimonials";
import WhyUs from "@/components/WhyUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <Featured />
      <WhyUs />
      <Collection />
      <HowToOrder />
      <Testimonials />
    </>
  );
}

import About from "@/components/About";

export const metadata = {
  title: "Our Story",
  description:
    "How Elan Fits began, and how we make leather slides, platforms, sandals and shoes by hand for women and men.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <About headingLevel="h1" />;
}

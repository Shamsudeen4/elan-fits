import Bag from "@/components/Bag";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { site } from "@/lib/site";
import { marcellus, montserrat } from "./font";
import "./globals.css";

export const metadata = {
  title: {
    default: `${site.name} | Handcrafted Leather Footwear`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${marcellus.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Bag />
      </body>
    </html>
  );
}

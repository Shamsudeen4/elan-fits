import Bag from "@/components/Bag";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { shareImage, site } from "@/lib/site";
import { dela, lexend } from "./font";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Handcrafted Leather Slides, Sandals & Shoes`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    type: "website",
    images: [shareImage("elan-fits", "Elan Fits logo beside a burgundy leather slide")],
  },
  ...(site.googleVerification && { verification: { google: site.googleVerification } }),
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lexend.variable} ${dela.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Bag />
      </body>
    </html>
  );
}

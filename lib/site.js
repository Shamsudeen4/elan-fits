// Everything you are likely to change lives in this file.
// Anything left empty ("" or null) is hidden from the site, never shown blank.

export const site = {
  name: "Elan Fits",
  tagline: "Quality with style",
  description:
    "Handcrafted leather slides, platforms, sandals and shoes for men and women.",
};

export const contact = {
  // Full number with country code, e.g. "+234 800 000 0000".
  // Once set, every "Order" button opens a WhatsApp chat about that product.
  whatsapp: "+234 817 607 4319",
  phone: "",
  email: "",
  // Full link, e.g. "https://instagram.com/yourname"
  instagram: "",
  // Town or address customers should know about
  location: "",
};

// price: text shown to customers, e.g. "₦25,000". null shows "Ask for price".
// featured: true also puts the product in the home page slideshow.
export const products = [
  {
    slug: "tan-cross-strap-slide",
    name: "Tan Cross-Strap Slide",
    description: "Overlapping tan straps on a dark brown footbed.",
    image: "/products/tan-cross-strap-slide.jpg",
    price: null,
    featured: true,
  },
  {
    slug: "t-strap-sandal",
    name: "Black T-Strap Sandal",
    description: "Black sandal with a T-bar front and an adjustable back strap.",
    image: "/products/t-strap-sandal.jpg",
    price: null,
    featured: true,
  },
  {
    slug: "black-cross-strap-slide",
    name: "Black Cross-Strap Slide",
    description: "Wide crossover straps in all black.",
    image: "/products/black-cross-strap-slide.jpg",
    price: null,
    featured: true,
  },
  {
    slug: "cut-out-slide",
    name: "Black Cut-Out Slide",
    description: "Slim black slide with a looped cut-out strap.",
    image: "/products/cut-out-slide.jpg",
    price: null,
    featured: true,
  },
  {
    slug: "buckle-slide",
    name: "Patterned Buckle Slide",
    description: "Patterned brown strap with gold-tone studs and a side buckle.",
    image: "/products/buckle-slide.jpg",
    price: null,
    featured: false,
  },
];

// Real customer quotes only, e.g. { quote: "…", name: "…" }.
// The section appears on the home page once there is at least one.
export const testimonials = [];

export function whatsappLink(message) {
  const number = contact.whatsapp.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

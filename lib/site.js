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
  // Orders from the bag and the contact button open a WhatsApp chat here.
  whatsapp: "+234 817 607 4319",
  phone: "",
  email: "",
  // Full link, e.g. "https://instagram.com/yourname"
  instagram: "",
  // Town or address customers should know about
  location: "",
};

// category: optional label shown beside the price, e.g. "Men".
// price: naira for one pair, as a plain number, e.g. 10000. null shows "Ask for price".
// featured: true also puts the product in the home page slideshow.
export const products = [
  {
    slug: "black-twist-strap-slide",
    name: "Black Twist-Strap Slide",
    description: "Black slide with a stitched, twisted crossover strap.",
    image: "/products/black-twist-strap-slide.jpg",
    price: 10000,
    featured: false,
  },
  {
    slug: "black-buckle-slide",
    name: "Black Buckle Slide",
    description: "Wide wrap-over black strap with a dark metal side buckle.",
    image: "/products/black-buckle-slide.jpg",
    price: 17000,
    featured: false,
  },
  {
    slug: "black-platform-slide",
    name: "Black Platform Slide",
    description: "Chunky platform sole with a wide, stitched black strap.",
    image: "/products/black-platform-slide.jpg",
    price: 15000,
    featured: false,
  },
  {
    slug: "woven-buckle-flat",
    name: "Woven Buckle Flat",
    description: "Cream woven flat with dark brown trim and a buckled strap.",
    image: "/products/woven-buckle-flat.jpg",
    price: 20000,
    featured: false,
  },
  {
    slug: "brown-side-buckle-slide",
    name: "Brown Side-Buckle Slide",
    description: "Wide glossy brown strap with a gold-tone side buckle.",
    image: "/products/brown-side-buckle-slide.jpg",
    price: 10000,
    featured: false,
  },
  {
    slug: "brown-chain-thong-slide",
    name: "Brown Chain Thong Slide",
    description: "Brown toe-post slide with a gold-tone chain detail.",
    image: "/products/brown-chain-thong-slide.jpg",
    price: 10000,
    featured: false,
  },
  {
    slug: "black-textured-mule",
    name: "Black Textured Mule",
    description: "Closed-toe black mule with a crocodile-style textured front.",
    image: "/products/black-textured-mule.jpg",
    price: 27000,
    category: "Men",
    featured: false,
  },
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
];

// Sizes customers can choose from. Edit this to match what you make.
export const sizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"];
export const SIZE_UNSURE = "not sure";

// Real customer quotes only, e.g. { quote: "…", name: "…" }.
// The section appears on the home page once there is at least one.
export const testimonials = [];

export function formatNaira(amount) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function priceLabel({ price }) {
  return price === null ? "Ask for price" : formatNaira(price);
}

export function whatsappLink(message) {
  const number = contact.whatsapp.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

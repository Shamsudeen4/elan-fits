// Everything you are likely to change lives in this file.
// Anything left empty ("" or null) is hidden from the site, never shown blank.

export const site = {
  name: "Elan Fits",
  tagline: "Quality with style",
  // The live address. Orders link to each shoe here, so change it if you buy a domain.
  url: "https://elan-fits.vercel.app",
  description:
    "Handcrafted leather slides, sandals, platforms and mules for women and men. Pick your size, add to cart and order on WhatsApp.",
  // The code from Google Search Console ("HTML tag" option), only the content part.
  googleVerification: "",
};

export const contact = {
  // Full number with country code, e.g. "+234 800 000 0000".
  // Orders from the bag and the contact button open a WhatsApp chat here.
  whatsapp: "+234 817 607 4319",
  phone: "",
  email: "",
  // Shown in the footer and on the contact page. Handles without the @.
  socials: [
    { label: "Instagram", handle: "elan_fitss", href: "https://www.instagram.com/elan_fitss" },
    { label: "TikTok", handle: "elan.fits", href: "https://www.tiktok.com/@elan.fits" },
  ],
  // Town or address customers should know about
  location: "",
};

// category: "Women", "Men" or "Unisex". Leave it out until you are sure: the shoe
//   then appears on both the Women and Men pages with no label.
// price: naira for one pair, as a plain number, e.g. 10000. null shows "Ask for price".
//   If women's and men's pairs cost different amounts, use { Women: 23000, Men: 28000 }.
// featured: true puts the shoe in the home page "Featured Items" carousel.
// image: a cut-out with a transparent background. The original photos are in /photos.
// Each shoe also needs /public/share/<slug>.jpg (1200 x 630): WhatsApp shows it with the link.
export const products = [
  {
    slug: "black-triple-strap-sandal",
    name: "Black Triple-Strap Sandal",
    description: "Black sandal with three wide stitched straps and an adjustable back strap.",
    image: "/products/black-triple-strap-sandal.webp",
    price: { Women: 20000, Men: 25000 },
    category: "Unisex",
    featured: true,
  },
  {
    slug: "navy-turn-lock-slide",
    name: "Navy Turn-Lock Slide",
    description: "Navy toe-post slide with contrast stitching and a metal turn-lock.",
    image: "/products/navy-turn-lock-slide.webp",
    price: { Women: 23000, Men: 28000 },
    category: "Unisex",
    featured: true,
  },
  {
    slug: "navy-cross-strap-slide",
    name: "Navy Cross-Strap Slide",
    description: "Wide crossover straps in deep navy with a stitched insole.",
    image: "/products/navy-cross-strap-slide.webp",
    price: 25000,
    category: "Men",
    featured: true,
  },
  {
    slug: "black-twist-strap-slide",
    name: "Black Twist-Strap Slide",
    description: "Black slide with a stitched, twisted crossover strap.",
    image: "/products/black-twist-strap-slide.webp",
    price: 10000,
    category: "Women",
    featured: false,
  },
  {
    slug: "black-buckle-slide",
    name: "Black Buckle Slide",
    description: "Wide wrap-over black strap with a dark metal side buckle.",
    image: "/products/black-buckle-slide.webp",
    price: 17000,
    category: "Unisex",
    featured: true,
  },
  {
    slug: "black-platform-slide",
    name: "Black Platform Slide",
    description: "Chunky platform sole with a wide, stitched black strap.",
    image: "/products/black-platform-slide.webp",
    price: 15000,
    category: "Women",
    featured: true,
  },
  {
    slug: "woven-buckle-flat",
    name: "Woven Buckle Flat",
    description: "Cream woven flat with dark brown trim and a buckled strap.",
    image: "/products/woven-buckle-flat.webp",
    price: 20000,
    category: "Women",
    featured: true,
  },
  {
    slug: "brown-side-buckle-slide",
    name: "Brown Side-Buckle Slide",
    description: "Wide glossy brown strap with a gold-tone side buckle.",
    image: "/products/brown-side-buckle-slide.webp",
    price: 10000,
    category: "Women",
    featured: true,
  },
  {
    slug: "black-textured-mule",
    name: "Black Textured Mule",
    description: "Closed-toe black mule with a crocodile-style textured front.",
    image: "/products/black-textured-mule.webp",
    price: 27000,
    category: "Men",
    featured: false,
  },
  {
    slug: "brown-toe-loop-sandal",
    name: "Brown Toe-Loop Sandal",
    description: "Soft brown sandal with a toe loop and an adjustable ankle strap.",
    image: "/products/brown-toe-loop-sandal.webp",
    price: { Women: 23000, Men: 28000 },
    category: "Unisex",
    featured: false,
  },
  {
    slug: "burgundy-turn-lock-slide",
    name: "Burgundy Turn-Lock Slide",
    description: "Burgundy toe-post slide with a stitched strap and a metal turn-lock.",
    image: "/products/burgundy-turn-lock-slide.webp",
    price: { Women: 22000, Men: 27000 },
    category: "Unisex",
    featured: false,
  },
  {
    slug: "black-textured-toe-loop-slide",
    name: "Black Textured Toe-Loop Slide",
    description: "Black slide with a crocodile-style texture and a toe loop.",
    image: "/products/black-textured-toe-loop-slide.webp",
    price: 17000,
    category: "Men",
    featured: true,
  },
  {
    slug: "tan-cross-strap-slide",
    name: "Tan Cross-Strap Slide",
    description: "Overlapping tan straps on a dark brown footbed.",
    image: "/products/tan-cross-strap-slide.webp",
    price: 10000,
    category: "Unisex",
    featured: false,
  },
  {
    slug: "t-strap-sandal",
    name: "Black T-Strap Sandal",
    description: "Black sandal with a T-bar front and an adjustable back strap.",
    image: "/products/t-strap-sandal.webp",
    price: { Women: 22000, Men: 27000 },
    category: "Unisex",
    featured: false,
  },
  {
    slug: "black-cross-strap-slide",
    name: "Black Cross-Strap Slide",
    description: "Wide crossover straps in all black.",
    image: "/products/black-cross-strap-slide.webp",
    price: 15000,
    category: "Unisex",
    featured: false,
  },
  {
    slug: "cut-out-slide",
    name: "Black Cut-Out Slide",
    description: "Slim black slide with a looped cut-out strap.",
    image: "/products/cut-out-slide.webp",
    price: 15000,
    category: "Women",
    featured: false,
  },
  {
    slug: "brown-chain-thong-slide",
    name: "Brown Chain Thong Slide",
    description: "Brown toe-post slide with a gold-tone chain detail.",
    image: "/products/brown-chain-thong-slide.webp",
    price: 10000,
    category: "Women",
    featured: false,
  },
];

// The shoes that take turns in the big opening banner, in order.
export const heroShoes = [
  "burgundy-turn-lock-slide",
  "black-cross-strap-slide",
  "navy-turn-lock-slide",
  "tan-cross-strap-slide",
  "brown-toe-loop-sandal",
  "black-textured-mule",
];

// Sizes customers can choose from. Edit this to match what you make.
export const sizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"];

// Real customer quotes only, e.g. { quote: "…", name: "…" }.
// The section appears on the home page once there is at least one.
export const testimonials = [
  {
    quote:
      "I wore these to a wedding straight out of the box and did not get a single blister. Usually I am counting down the minutes until I can take dress shoes off, but I was on my feet for hours and honestly forgot I was wearing a brand new pair. Months later they still look sharp.",
    name: "David O.",
  },
  {
    quote:
      "Basically the only pair I reach for now. I walk a lot during my daily commute and these have held up better than anything else in my closet. No painful break in week, just comfortable from day one.",
    name: "Sarah M.",
  },
  {
    quote:
      "I have slightly wider feet, so most sleek sneakers start pinching after an hour. These actually give my toes enough room without looking bulky, and they still look clean enough to wear with smart casual outfits.",
    name: "Tunde A.",
  },
  {
    quote:
      "I stand for most of the day at work and went through three different pairs of shoes before trying these. Solid support, no heel slipping, and my feet do not ache when I get home. I already came back for a second color.",
    name: "Soffiyah J.",
  },
];

export function productsFor(group) {
  if (group === "Unisex") {
    return products.filter(({ category }) => category === "Unisex");
  }
  return products.filter(
    ({ category }) => !category || category === "Unisex" || category === group,
  );
}

export function formatNaira(amount) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

// The choices for a shoe priced separately for women and men, otherwise none.
export function fitsOf({ price }) {
  return price !== null && typeof price === "object" ? Object.keys(price) : [];
}

// The price of one pair, or null when it is unknown or a fit is still needed.
export function priceOf(product, fit) {
  return fitsOf(product).length ? (product.price[fit] ?? null) : product.price;
}

export function priceLabel(product, fit) {
  const price = priceOf(product, fit);
  if (price !== null) return formatNaira(price);
  if (!fitsOf(product).length) return "Ask for price";
  const prices = Object.values(product.price);
  return `${formatNaira(Math.min(...prices))} – ${formatNaira(Math.max(...prices))}`;
}

// The picture and address shown when a shoe's link is shared, e.g. on WhatsApp.
export const shareImage = (name, alt) => ({
  url: `/share/${name}.jpg`,
  width: 1200,
  height: 630,
  alt,
});
export const productUrl = (slug) => `${site.url}/products/${slug}`;

export function whatsappLink(message) {
  const number = contact.whatsapp.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

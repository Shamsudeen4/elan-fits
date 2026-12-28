import { products, productUrl, shareImage, site } from "@/lib/site";

const pages = ["", "/women", "/men", "/unisex", "/products", "/about", "/contact"];

// The list of pages for Google. New shoes are added by themselves.
export default function sitemap() {
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}` })),
    ...products.map(({ slug, name }) => ({
      url: productUrl(slug),
      images: [`${site.url}${shareImage(slug, name).url}`],
    })),
  ];
}

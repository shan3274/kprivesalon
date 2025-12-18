import productsJson from "../../data/products.json";

export type Product = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  highlights: string[];
  benefits: string[];
  howToUse: string[];
  ingredients: string;
  price: string;
  originalPrice: string;
  rating: number;
  href: string;
};

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const products: Product[] = productsJson.map((p: any) => {
  const name = p.name || "Untitled Product";
  const mrp = p.mrp ?? null;
  const price = mrp ? `₹${mrp}` : "Contact for price";
  return {
    slug: slugify(name),
    title: name,
    description: name,
    longDescription: `${name} — premium salon product selected by K Privé specialists.`,
    image: "/image/product-placeholder.svg",
    highlights: [],
    benefits: ["Professional-grade formula", "Salon-tested"],
    howToUse: ["Use as directed by your stylist"],
    ingredients: "Refer to product packaging.",
    price,
    originalPrice: "",
    rating: 4.8,
    href: "#",
  };
});

export const productShowcase = products.slice(0, 6);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

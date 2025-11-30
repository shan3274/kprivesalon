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

export const products: Product[] = productsJson;

export const productShowcase = products.slice(0, 3);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

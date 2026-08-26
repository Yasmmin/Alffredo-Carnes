import { Product } from "../types/product";

export function getProductEstimatedPrice(product: Product, weight?: number, quantity = 1): number {
  const finalWeight = weight ?? product.weight;
  return product.priceKg * finalWeight * quantity;
}

export function findProductBySlug(productsList: Product[], slug: string): Product | undefined {
  return productsList.find((item) => item.slug === slug);
}


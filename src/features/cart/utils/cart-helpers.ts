import { Product } from "@/features/products/types/product";
import { products } from "@/features/products/data/products";
import { CartItem, DetailedCartItem } from "../types/cart";

export function getDetailedCart(cart: CartItem[], productList: Product[] = products): DetailedCartItem[] {
  return cart
    .map((item) => {
      const product = productList.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter((item): item is DetailedCartItem => item !== null);
}

export function calculateCartSubtotal(items: DetailedCartItem[]): number {
  return items.reduce(
    (sum, item) => sum + item.product.priceKg * item.weight * item.quantity,
    0
  );
}

export function calculateCartTotalCount(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}


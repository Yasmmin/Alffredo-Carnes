import { Product } from "@/features/products/types/product";

export interface CartItem {
  productId: string;
  quantity: number;
  weight: number;
}

export interface DetailedCartItem extends CartItem {
  product: Product;
}


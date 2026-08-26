import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Product } from "@/features/products/types/product";
import { CartItem } from "../types/cart";
import { calculateCartTotalCount } from "../utils/cart-helpers";

const STORAGE_KEY = "alffredo-cart";

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch {
      // Ignora dados corrompidos no local storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }
  }, [cart, hydrated]);

  const addToCart = (product: Product, weight = product.weight, quantity = 1) => {
    setCart((current) => {
      const found = current.findIndex(
        (item) => item.productId === product.id && item.weight === weight
      );
      if (found >= 0) {
        return current.map((item, index) =>
          index === found ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...current, { productId: product.id, weight, quantity }];
    });
    toast.success(`${product.name} adicionado ao carrinho.`);
  };

  const updateQuantity = (index: number, quantity: number) => {
    setCart((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (index: number) => {
    setCart((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = calculateCartTotalCount(cart);

  return {
    cart,
    setCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    cartCount,
    hydrated,
  };
}


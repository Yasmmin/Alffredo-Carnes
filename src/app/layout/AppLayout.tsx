import { ReactNode, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Toaster } from "@/shared/components/ui/sonner";
import { Link } from "@/app/routes/Link";
import { CartItem } from "@/features/cart/types/cart";
import { CartPage } from "@/features/cart/components/CartPage";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileBottomNav } from "./MobileBottomNav";

interface AppLayoutProps {
  cartCount: number;
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
  children: ReactNode;
}

export function AppLayout({ cartCount, cart, setCart, children }: AppLayoutProps) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      {children}
      <Footer />
      <MobileBottomNav cartCount={cartCount} />
      <Link
        className="floating-order"
        href="/produtos?intent=whatsapp"
        aria-label="Começar um pedido"
      >
        <ShoppingBag size={21} />
        <span>Começar pedido</span>
      </Link>
      {cartOpen && (
        <CartPage
          cart={cart}
          setCart={setCart}
          onClose={() => setCartOpen(false)}
        />
      )}
      <Toaster position="top-center" richColors />
    </>
  );
}


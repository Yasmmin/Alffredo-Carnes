import { ReactNode } from "react";
import { ShoppingBag } from "lucide-react";
import { Toaster } from "@/shared/components/ui/sonner";
import { Link } from "@/app/routes/Link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MobileBottomNav } from "./MobileBottomNav";

interface AppLayoutProps {
  cartCount: number;
  children: ReactNode;
}

export function AppLayout({ cartCount, children }: AppLayoutProps) {
  return (
    <>
      <Header cartCount={cartCount} />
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
      <Toaster position="top-center" richColors />
    </>
  );
}


import { Beef, Home, PackageCheck, Percent, ShoppingBag } from "lucide-react";
import { Link } from "@/app/routes/Link";

interface MobileBottomNavProps {
  cartCount: number;
}

export function MobileBottomNav({ cartCount }: MobileBottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Navegação rápida">
      <Link href="/">
        <Home />
        <span>Início</span>
      </Link>
      <Link href="/produtos">
        <Beef />
        <span>Categorias</span>
      </Link>
      <Link href="/carrinho" className="bottom-cart">
        <span className="bottom-cart__icon">
          <ShoppingBag />
          {cartCount > 0 && <strong>{cartCount}</strong>}
        </span>
        <span className="bottom-cart__label">Carrinho</span>
      </Link>
      <Link href="/produtos?intent=whatsapp">
        <PackageCheck />
        <span>Pedir</span>
      </Link>
      <Link href="/ofertas">
        <Percent />
        <span>Ofertas</span>
      </Link>
    </nav>
  );
}


import { Beef, Home, PackageCheck, Percent, ShoppingBag } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { whatsapp } from "@/shared/utils/whatsapp";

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
      <Link href="/ofertas">
        <Percent />
        <span>Ofertas</span>
      </Link>
      <a
        href={whatsapp(
          CONTACT_INFO.whatsappOrdersRaw,
          "Olá! Gostaria de atendimento da ALFFREDO."
        )}
        target="_blank"
        rel="noreferrer"
      >
        <PackageCheck />
        <span>Pedidos</span>
      </a>
      <Link href="/carrinho" className="bottom-cart">
        <ShoppingBag />
        <span>Carrinho</span>
        {cartCount > 0 && <strong>{cartCount}</strong>}
      </Link>
    </nav>
  );
}


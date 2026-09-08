import {
  ChevronRight,
  MapPin,
  Menu,
  Phone,
  ShoppingBag,
  Snowflake,
  X,
} from "lucide-react";
import { Link } from "@/app/routes/Link";
import { Logo } from "@/shared/components/Logo";
import { SearchForm } from "@/shared/components/SearchForm";
import { CONTACT_INFO, navLinks } from "@/shared/constants/navigation";
import { whatsapp } from "@/shared/utils/whatsapp";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
} from "@/shared/components/ui/drawer";

interface HeaderProps {
  cartCount: number;
  onCartOpen: () => void;
}

function MobileMenu({ cartCount, onCartOpen }: { cartCount: number; onCartOpen: () => void }) {
  return (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        <button className="icon-button" aria-label="Abrir menu">
          <Menu size={22} />
        </button>
      </DrawerTrigger>
      <DrawerContent className="mobile-menu-drawer">
        <DrawerHeader className="mobile-menu-head">
          <Logo />
          <DrawerClose asChild>
            <button className="icon-button" aria-label="Fechar menu">
              <X size={20} />
            </button>
          </DrawerClose>
        </DrawerHeader>
        <DrawerDescription className="sr-only">
          Navegação principal da ALFFREDO Carnes.
        </DrawerDescription>
        <nav className="mobile-menu-links" aria-label="Menu mobile">
          <DrawerClose asChild>
            <Link href="/produtos">Todos os produtos</Link>
          </DrawerClose>
          {navLinks.map(([href, label]) => (
            <DrawerClose asChild key={href}>
              <Link href={href}>
                {label}
                <ChevronRight size={16} />
              </Link>
            </DrawerClose>
          ))}
        </nav>
        <DrawerFooter>
          <a
            className="button button--wine"
            href={whatsapp(
              CONTACT_INFO.whatsappB2bRaw,
              "Olá! Gostaria de falar com a distribuição da ALFFREDO."
            )}
            target="_blank"
            rel="noreferrer"
          >
            Falar com a distribuição
          </a>
          <DrawerClose asChild>
            <button className="menu-cart-link" type="button" onClick={onCartOpen}>
              <ShoppingBag size={18} /> Carrinho <strong>{cartCount}</strong>
            </button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Header({ cartCount, onCartOpen }: HeaderProps) {
  return (
    <>
      {/*
        <div className="benefit-bar">
          <div className="shell">
            <span>
              <Snowflake size={14} /> Entrega refrigerada em Porto Alegre e região.
            </span>
            <Link href="/para-estabelecimentos">
              Conheça nossa distribuição para estabelecimentos
            </Link>
          </div>
        </div>
      */}
      <header className="site-header">
        <div className="shell desktop-header">
          <Logo />
          <SearchForm />
          <div className="header-actions">
            <a
              href={CONTACT_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={18} />
              <span>Localização</span>
            </a>
            <Link href="/atendimento">
              <Phone size={18} />
              <span>Atendimento</span>
            </Link>
            <button type="button" onClick={onCartOpen} className="cart-link header-cart-button">
              <ShoppingBag size={20} />
              <span>Carrinho</span>
              <strong>{cartCount}</strong>
            </button>
          </div>
        </div>
        <div className="shell mobile-header">
          <div className="mobile-header-row">
            <MobileMenu cartCount={cartCount} onCartOpen={onCartOpen} />
            <Logo compact />
            <button
              className="icon-button cart-icon"
              type="button"
              onClick={onCartOpen}
              aria-label={`Carrinho com ${cartCount} itens`}
            >
              <ShoppingBag size={21} />
              <strong>{cartCount}</strong>
            </button>
          </div>
          <SearchForm compact />
        </div>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <div className="shell">
            {navLinks.map(([href, label]) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}


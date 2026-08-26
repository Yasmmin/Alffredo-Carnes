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
}

function MobileMenu({ cartCount }: { cartCount: number }) {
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
          <Link className="menu-cart-link" href="/carrinho">
            <ShoppingBag size={18} /> Carrinho <strong>{cartCount}</strong>
          </Link>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Header({ cartCount }: HeaderProps) {
  return (
    <>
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
            <a
              href={whatsapp(
                CONTACT_INFO.whatsappOrdersRaw,
                "Olá! Gostaria de atendimento da ALFFREDO."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <Phone size={18} />
              <span>Atendimento</span>
            </a>
            <Link href="/carrinho" className="cart-link">
              <ShoppingBag size={20} />
              <span>Carrinho</span>
              <strong>{cartCount}</strong>
            </Link>
          </div>
        </div>
        <div className="shell mobile-header">
          <div className="mobile-header-row">
            <MobileMenu cartCount={cartCount} />
            <Logo compact />
            <Link
              className="icon-button cart-icon"
              href="/carrinho"
              aria-label={`Carrinho com ${cartCount} itens`}
            >
              <ShoppingBag size={21} />
              <strong>{cartCount}</strong>
            </Link>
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


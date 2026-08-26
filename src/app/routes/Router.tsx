import { ReactNode } from "react";
import { Product } from "@/features/products/types/product";
import { HomePage } from "@/features/home/components/HomePage";
import { CatalogPage } from "@/features/catalog/components/CatalogPage";
import { ProductDetailPage } from "@/features/products/components/ProductDetailPage";
import { CartPage } from "@/features/cart/components/CartPage";
import { CartItem } from "@/features/cart/types/cart";
import { EstablishmentsPage } from "@/features/establishments/components/EstablishmentsPage";
import { AboutPage } from "@/features/institutional/components/AboutPage";
import { ContactPage } from "@/features/institutional/components/ContactPage";
import { Link } from "./Link";

interface AppRouterProps {
  pathname: string;
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
  onAddToCart: (product: Product, weight?: number, quantity?: number) => void;
}

export function AppRouter({ pathname, cart, setCart, onAddToCart }: AppRouterProps) {
  let pageContent: ReactNode;

  if (pathname === "/" || !pathname) {
    pageContent = <HomePage onAdd={onAddToCart} />;
  } else if (
    pathname === "/produtos" ||
    pathname === "/ofertas" ||
    pathname.startsWith("/categoria/")
  ) {
    pageContent = <CatalogPage pathname={pathname} onAdd={onAddToCart} />;
  } else if (pathname.startsWith("/produto/")) {
    const slug = pathname.split("/")[2] ?? "";
    pageContent = <ProductDetailPage slug={slug} onAdd={onAddToCart} />;
  } else if (pathname === "/carrinho") {
    pageContent = <CartPage cart={cart} setCart={setCart} />;
  } else if (pathname === "/para-estabelecimentos") {
    pageContent = <EstablishmentsPage />;
  } else if (pathname === "/sobre") {
    pageContent = <AboutPage />;
  } else if (pathname === "/contato") {
    pageContent = <ContactPage />;
  } else {
    pageContent = (
      <main className="page-main">
        <div className="shell empty-state">
          <h1>Página não encontrada</h1>
          <p>O corte ou página que você procurou não existe.</p>
          <Link className="button button--wine" href="/">
            Voltar ao início
          </Link>
        </div>
      </main>
    );
  }

  return <>{pageContent}</>;
}

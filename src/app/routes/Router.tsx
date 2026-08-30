import { lazy, ReactNode, Suspense } from "react";
import { Product } from "@/features/products/types/product";
import { CartItem } from "@/features/cart/types/cart";
import { Link } from "./Link";

const HomePage = lazy(() => import("@/features/home/components/HomePage").then((module) => ({ default: module.HomePage })));
const CatalogPage = lazy(() => import("@/features/catalog/components/CatalogPage").then((module) => ({ default: module.CatalogPage })));
const ProductDetailPage = lazy(() => import("@/features/products/components/ProductDetailPage").then((module) => ({ default: module.ProductDetailPage })));
const CartPage = lazy(() => import("@/features/cart/components/CartPage").then((module) => ({ default: module.CartPage })));
const EstablishmentsPage = lazy(() => import("@/features/establishments/components/EstablishmentsPage").then((module) => ({ default: module.EstablishmentsPage })));
const AboutPage = lazy(() => import("@/features/institutional/components/AboutPage").then((module) => ({ default: module.AboutPage })));
const ContactPage = lazy(() => import("@/features/institutional/components/ContactPage").then((module) => ({ default: module.ContactPage })));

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

  return (
    <Suspense
      fallback={
        <main className="page-main route-loading" aria-label="Carregando página">
          <div className="shell"><span /></div>
        </main>
      }
    >
      {pageContent}
    </Suspense>
  );
}

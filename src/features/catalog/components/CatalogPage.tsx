import { useEffect, useMemo, useState } from "react";
import { ChevronRight, Search, ShoppingBag, SlidersHorizontal } from "lucide-react";
import { Link } from "@/app/routes/Link";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/shared/components/ui/drawer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Product } from "@/features/products/types/product";
import { products } from "@/features/products/data/products";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { CatalogFiltersState } from "../types/catalog";
import { categoryNames } from "../data/categories";
import { filterAndSortProducts } from "../utils/filter-products";
import { FilterFields, emptyFilters } from "./CatalogFilters";

interface CatalogPageProps {
  pathname: string;
  onAdd: (product: Product, weight?: number, quantity?: number) => void;
}

export function CatalogPage({ pathname, onAdd }: CatalogPageProps) {
  const initialCategory = pathname.startsWith("/categoria/")
    ? pathname.split("/")[2]
    : "todos";

  const [filters, setFilters] = useState<CatalogFiltersState>({
    ...emptyFilters,
    category: initialCategory,
  });
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("destaques");
  const [loading, setLoading] = useState(true);
  const [orderIntent, setOrderIntent] = useState(false);
  const offersOnly = pathname === "/ofertas";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") ?? "");
    setOrderIntent(params.get("intent") === "whatsapp");
    setFilters((current) => ({
      ...current,
      category: pathname.startsWith("/categoria/") ? pathname.split("/")[2] : "todos",
    }));
  }, [pathname]);

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 280);
    return () => window.clearTimeout(timer);
  }, [filters, query, sort]);

  const filtered = useMemo(() => {
    return filterAndSortProducts(products, filters, query, sort, offersOnly);
  }, [filters, query, sort, offersOnly]);

  const title = offersOnly
    ? "Ofertas da semana"
    : initialCategory !== "todos"
    ? categoryNames[initialCategory] ?? "Produtos"
    : query
    ? `Resultados para “${query}”`
    : "Todos os produtos";

  const reset = () => {
    setFilters({ ...emptyFilters, category: initialCategory });
    setQuery("");
  };

  return (
    <main className="page-main">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Trilha de navegação">
          <Link href="/">Início</Link>
          <ChevronRight size={14} />
          <span>{title}</span>
        </nav>

        <div className="catalog-heading">
          <div>
            <p className="eyebrow">Catálogo demonstrativo</p>
            <h1>{title}</h1>
            <p>Encontre cortes selecionados para o dia a dia, churrasco e ocasiões especiais.</p>
          </div>
          <div className="catalog-sort">
            <span>{filtered.length} produtos encontrados</span>
            <Select value={sort} onValueChange={(value) => value && setSort(value)}>
              <SelectTrigger aria-label="Ordenar produtos">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="destaques">Destaques</SelectItem>
                <SelectItem value="menor">Menor preço</SelectItem>
                <SelectItem value="maior">Maior preço</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {orderIntent && (
          <div className="order-guidance" role="status">
            <ShoppingBag aria-hidden="true" />
            <div>
              <strong>Monte seu pedido antes de abrir o WhatsApp.</strong>
              <span>Selecione seus produtos primeiro para continuar o pedido pelo WhatsApp.</span>
            </div>
          </div>
        )}

        <nav className="catalog-category-nav" aria-label="Categorias de produtos">
          <Link className={initialCategory === "todos" && !offersOnly ? "active" : ""} href="/produtos">
            Todos
          </Link>
          {Object.entries(categoryNames).map(([slug, label]) => (
            <Link
              className={initialCategory === slug ? "active" : ""}
              href={`/categoria/${slug}`}
              key={slug}
            >
              {label}
            </Link>
          ))}
          <Link className={offersOnly ? "active" : ""} href="/ofertas">Ofertas</Link>
        </nav>

        <div className="catalog-layout">
          <aside className="desktop-filters">
            <div className="filters-title">
              <h2>Filtros</h2>
              <button onClick={reset}>Limpar</button>
            </div>
            <FilterFields filters={filters} setFilters={setFilters} />
          </aside>

          <div className="catalog-results">
            <div className="mobile-filter-row">
              <Drawer>
                <DrawerTrigger asChild>
                  <button className="button button--outline-dark">
                    <SlidersHorizontal size={17} /> Filtros
                  </button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Filtrar produtos</DrawerTitle>
                    <DrawerDescription>
                      Refine a seleção por categoria, ocasião, corte e preço.
                    </DrawerDescription>
                  </DrawerHeader>
                  <div className="drawer-filters">
                    <FilterFields filters={filters} setFilters={setFilters} />
                  </div>
                  <DrawerFooter>
                    <DrawerClose asChild>
                      <button className="button button--wine">
                        Ver {filtered.length} produtos
                      </button>
                    </DrawerClose>
                    <button className="button button--outline-dark" onClick={reset}>
                      Limpar filtros
                    </button>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
              <span>{filtered.length} produtos</span>
            </div>

            {!loading && filtered.length === 0 ? (
              <div className="empty-state">
                <Search size={32} />
                <h2>Nenhum produto encontrado</h2>
                <p>Tente alterar os filtros ou buscar por outro nome.</p>
                <button className="button button--wine" onClick={reset}>
                  Limpar filtros
                </button>
              </div>
            ) : (
              <ProductGrid items={filtered} onAdd={onAdd} loading={loading} />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}


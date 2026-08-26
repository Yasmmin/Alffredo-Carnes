import { Product } from "@/features/products/types/product";
import { CatalogFiltersState } from "../types/catalog";
import { categoryNames } from "../data/categories";

export function filterAndSortProducts(
  productsList: Product[],
  filters: CatalogFiltersState,
  query: string,
  sort: string,
  offersOnly = false
): Product[] {
  const search = query.toLocaleLowerCase("pt-BR");

  const filtered = productsList.filter((product) => {
    if (offersOnly && !product.oldPriceKg) return false;
    if (filters.category !== "todos" && product.category !== filters.category) return false;
    if (filters.occasion !== "todas" && product.occasion !== filters.occasion) return false;
    if (filters.type !== "todos" && product.type !== filters.type) return false;
    if (filters.availability === "disponiveis" && !product.available) return false;
    if (filters.price === "ate40" && product.priceKg > 40) return false;
    if (filters.price === "40a80" && (product.priceKg < 40 || product.priceKg > 80)) return false;
    if (filters.price === "acima80" && product.priceKg <= 80) return false;

    if (!search) return true;

    const catName = categoryNames[product.category] ?? "";
    const haystack = `${product.name} ${catName} ${product.type}`.toLocaleLowerCase("pt-BR");
    return haystack.includes(search);
  });

  return [...filtered].sort((a, b) => {
    if (sort === "menor") return a.priceKg - b.priceKg;
    if (sort === "maior") return b.priceKg - a.priceKg;
    return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
  });
}


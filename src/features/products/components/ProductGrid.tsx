import { Skeleton } from "@/shared/components/ui/skeleton";
import { Product } from "../types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  items: Product[];
  onAdd: (product: Product, weight?: number, quantity?: number) => void;
  loading?: boolean;
}

export function ProductGrid({ items, onAdd, loading = false }: ProductGridProps) {
  if (loading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 4 }).map((_, index) => (
          <div className="product-skeleton" key={index}>
            <Skeleton className="skeleton-image" />
            <Skeleton className="skeleton-line" />
            <Skeleton className="skeleton-line skeleton-line--short" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="product-grid">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}


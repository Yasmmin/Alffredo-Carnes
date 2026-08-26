import { useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { Link } from "@/app/routes/Link";
import { money } from "@/shared/utils/formatters";
import { categoryNames } from "@/features/catalog/data/categories";
import { Product } from "../types/product";
import { ProductPhoto } from "./ProductPhoto";
import { Quantity } from "./Quantity";

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product, weight?: number, quantity?: number) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <article className="product-card">
      <Link href={`/produto/${product.slug}`}>
        <ProductPhoto product={product} />
      </Link>
      <button
        className="favorite"
        type="button"
        aria-label={`Favoritar ${product.name}`}
        onClick={() => toast("Favoritos estarão disponíveis em uma próxima etapa.")}
      >
        <Heart size={19} />
      </button>
      <div className="product-card__body">
        <p className="product-category">{categoryNames[product.category] ?? product.category}</p>
        <Link href={`/produto/${product.slug}`}>
          <h3>{product.name}</h3>
        </Link>
        <p className="weight-note">
          Peso aproximado: {product.weight.toLocaleString("pt-BR")} kg
        </p>
        <div className="price-row">
          <div>
            {product.oldPriceKg && <del>{money(product.oldPriceKg)}/kg</del>}
            <strong>
              {money(product.priceKg)}
              <small>/kg</small>
            </strong>
            <span>Estimado: {money(product.priceKg * product.weight)}</span>
          </div>
        </div>
        <div className="card-actions">
          <Quantity value={quantity} onChange={setQuantity} />
          <button
            className="button button--wine"
            type="button"
            onClick={() => onAdd(product, product.weight, quantity)}
          >
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}


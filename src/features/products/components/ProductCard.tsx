import { useEffect, useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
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
  const [added, setAdded] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1400);
    return () => window.clearTimeout(timer);
  }, [added]);

  const addProduct = () => {
    onAdd(product, product.weight, quantity);
    setAdded(true);
  };

  return (
    <motion.article
      className="product-card"
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
    >
      <Link href={`/produto/${product.slug}`}>
        <ProductPhoto product={product} />
      </Link>
      <div className="product-card__body">
        <div className="product-card__meta">
          <p className="product-category">{categoryNames[product.category] ?? product.category}</p>
          <span className="stock-status">Disponível</span>
        </div>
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
          <motion.button
            className="button button--wine"
            type="button"
            onClick={addProduct}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            aria-live="polite"
          >
            {added ? <Check size={17} /> : <ShoppingBag size={17} />}
            {added ? "Adicionado" : "Adicionar"}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}


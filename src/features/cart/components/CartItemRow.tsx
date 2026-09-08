import { Trash2 } from "lucide-react";
import { money } from "@/shared/utils/formatters";
import { categoryNames } from "@/features/catalog/data/categories";
import { Quantity } from "@/features/products/components/Quantity";
import { DetailedCartItem } from "../types/cart";

interface CartItemRowProps {
  item: DetailedCartItem;
  index: number;
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemove: (index: number) => void;
}

export function CartItemRow({
  item,
  index,
  onUpdateQuantity,
  onRemove,
}: CartItemRowProps) {
  return (
    <article className="cart-item">
      <div className="cart-item__image">
        <img src={item.product.image ?? "/images/cortes-alffredo.png"} alt={item.product.name} />
      </div>
      <div className="cart-item__info">
        <p>{categoryNames[item.product.category] ?? item.product.category}</p>
        <h2>{item.product.name}</h2>
        <span>{item.weight.toLocaleString("pt-BR")} kg por unidade</span>
        <strong>{money(item.product.priceKg * item.weight * item.quantity)}</strong>
      </div>
      <div className="cart-item__actions">
        <button
          className="remove-button"
          onClick={() => onRemove(index)}
          aria-label={`Remover ${item.product.name}`}
        >
          <Trash2 size={17} /> Remover
        </button>
        <Quantity
          value={item.quantity}
          onChange={(qty) => onUpdateQuantity(index, qty)}
        />
      </div>
    </article>
  );
}


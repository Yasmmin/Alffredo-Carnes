import { ArrowRight, ShoppingBag } from "lucide-react";
import { ChevronRight } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { generateWhatsAppOrderUrl } from "@/features/checkout/utils/checkout-whatsapp";
import { CartItem } from "../types/cart";
import { getDetailedCart, calculateCartSubtotal } from "../utils/cart-helpers";
import { CartItemRow } from "./CartItemRow";
import { CartSummary } from "./CartSummary";

interface CartPageProps {
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
}

export function CartPage({ cart, setCart }: CartPageProps) {
  const detailed = getDetailedCart(cart);
  const subtotal = calculateCartSubtotal(detailed);

  const updateQuantity = (index: number, quantity: number) => {
    setCart(
      cart.map((item, itemIndex) =>
        itemIndex === index ? { ...item, quantity } : item
      )
    );
  };

  const removeItem = (index: number) => {
    setCart(cart.filter((_, itemIndex) => itemIndex !== index));
  };

  const finishOrder = (fulfilment: string) => {
    if (!detailed.length) return;
    const url = generateWhatsAppOrderUrl(detailed, subtotal, fulfilment);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="page-main">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Trilha de navegação">
          <Link href="/">Início</Link>
          <ChevronRight size={14} />
          <span>Carrinho</span>
        </nav>

        <div className="cart-heading">
          <div>
            <p className="eyebrow">Seu pedido</p>
            <h1>Carrinho</h1>
          </div>
          <Link className="text-link" href="/produtos">
            Continuar comprando <ArrowRight size={16} />
          </Link>
        </div>

        {!detailed.length ? (
          <div className="empty-state empty-state--cart">
            <ShoppingBag size={36} />
            <h2>Seu carrinho está vazio</h2>
            <p>Explore nosso catálogo demonstrativo e escolha seus cortes.</p>
            <Link className="button button--wine" href="/produtos">
              Ver produtos
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <section className="cart-items" aria-label="Itens do carrinho">
              {detailed.map((item, index) => (
                <CartItemRow
                  key={`${item.productId}-${item.weight}`}
                  item={item}
                  index={index}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </section>

            <CartSummary subtotal={subtotal} onFinish={finishOrder} />
          </div>
        )}
      </div>
    </main>
  );
}


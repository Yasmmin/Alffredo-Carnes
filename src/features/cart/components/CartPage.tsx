import { ArrowLeft, ArrowRight, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "@/app/routes/Link";
import { useRouter } from "@/app/routes/useRouter";
import { generateWhatsAppOrderUrl } from "@/features/checkout/utils/checkout-whatsapp";
import { money } from "@/shared/utils/formatters";
import { CartItem } from "../types/cart";
import { getDetailedCart, calculateCartSubtotal } from "../utils/cart-helpers";
import { CartItemRow } from "./CartItemRow";
import { CartSummary } from "./CartSummary";

interface CartDrawerProps {
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
  onClose?: () => void;
}

export function CartPage({ cart, setCart, onClose }: CartDrawerProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [customerName, setCustomerName] = useState("");
  const detailed = getDetailedCart(cart);
  const subtotal = calculateCartSubtotal(detailed);
  const itemCount = detailed.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (!detailed.length) {
      setStep(1);
      setCustomerName("");
    }
  }, [detailed.length]);

  const closeCart = () => {
    if (onClose) {
      onClose();
      return;
    }

    router.push("/produtos");
  };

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

  const continueToCheckout = () => {
    if (itemCount > 0) setStep(2);
  };

  const finishOrder = (fulfilment: string, name: string, cep: string) => {
    if (!detailed.length) return;
    const url = generateWhatsAppOrderUrl(detailed, subtotal, fulfilment, name, cep);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="cart-overlay" onClick={closeCart}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="cart-drawer__header">
          <div>
            <p className="cart-drawer__eyebrow">
              {step === 1 ? "Seu pedido" : "Etapa 2 de 2"}
            </p>
            <div className="cart-drawer__title-row">
              <h1 id="cart-drawer-title">
                {step === 1 ? "Carrinho" : "Finalizar pedido"}
              </h1>
              {step === 1 && (
                <span>
                  {itemCount} {itemCount === 1 ? "item" : "itens"}
                </span>
              )}
            </div>
          </div>
          <button
            className="cart-drawer__close"
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
          >
            <X size={22} />
          </button>
        </header>

        {!detailed.length ? (
          <div className="cart-drawer__empty">
            <span className="cart-drawer__empty-icon">
              <ShoppingBag size={25} />
            </span>
            <p className="cart-drawer__eyebrow">Seu pedido está esperando</p>
            <h2>Seu carrinho está vazio</h2>
            <p>Escolha seus cortes favoritos e monte seu próximo pedido.</p>
            <Link className="button button--wine" href="/produtos" onClick={closeCart}>
              Ver produtos <ArrowRight size={17} />
            </Link>
          </div>
        ) : step === 1 ? (
          <>
            <div className="cart-drawer__content">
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
            </div>

            <footer className="cart-drawer__footer">
              <div className="cart-drawer__subtotal">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>
              <p className="cart-drawer__note">
                O valor final pode variar conforme o peso real dos cortes.
              </p>
              <button
                className="button button--wine cart-drawer__continue"
                type="button"
                onClick={continueToCheckout}
                disabled={itemCount < 1}
              >
                Continuar <ArrowRight size={18} />
              </button>
              <p className="cart-drawer__next-step">
                Endereço e finalização serão adicionados na próxima etapa.
              </p>
            </footer>
          </>
        ) : (
          <div className="cart-drawer__checkout">
            <button
              className="cart-step-back"
              type="button"
              onClick={() => setStep(1)}
            >
              <ArrowLeft size={16} /> Voltar ao carrinho
            </button>


            <CartSummary
              subtotal={subtotal}
              customerName={customerName}
              onCustomerNameChange={setCustomerName}
              onFinish={finishOrder}
            />
          </div>
        )}
      </aside>
    </div>
  );
}


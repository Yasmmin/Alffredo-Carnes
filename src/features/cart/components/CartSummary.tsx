import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { money } from "@/shared/utils/formatters";
import { FulfilmentSelector } from "@/features/checkout/components/FulfilmentSelector";

interface CartSummaryProps {
  subtotal: number;
  onFinish: (fulfilment: string) => void;
}

export function CartSummary({ subtotal, onFinish }: CartSummaryProps) {
  const [fulfilment, setFulfilment] = useState("entrega");
  const [cep, setCep] = useState("");

  return (
    <aside className="order-summary">
      <h2>Resumo do pedido</h2>

      <FulfilmentSelector value={fulfilment} onChange={setFulfilment} />

      {fulfilment === "entrega" && (
        <label className="cep-field">
          <span>CEP para simulação</span>
          <div>
            <input
              value={cep}
              onChange={(event) =>
                setCep(event.target.value.replace(/\D/g, "").slice(0, 8))
              }
              placeholder="00000-000"
              inputMode="numeric"
            />
            <button
              type="button"
              onClick={() =>
                toast.info("O cálculo de frete será integrado na próxima etapa.")
              }
            >
              Calcular
            </button>
          </div>
        </label>
      )}

      <label className="coupon">
        <span>Cupom</span>
        <div>
          <input placeholder="Digite o código" />
          <button
            type="button"
            onClick={() =>
              toast.info("Cupons serão ativados na integração futura.")
            }
          >
            Aplicar
          </button>
        </div>
      </label>

      <dl>
        <div>
          <dt>Subtotal estimado</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div>
          <dt>Entrega</dt>
          <dd>A calcular</dd>
        </div>
        <div className="total">
          <dt>Total estimado</dt>
          <dd>{money(subtotal)}</dd>
        </div>
      </dl>

      <p>O valor final pode variar conforme o peso real dos cortes.</p>

      <button
        className="button button--wine checkout-button"
        type="button"
        onClick={() => onFinish(fulfilment)}
      >
        Finalizar pelo WhatsApp <ArrowRight size={18} />
      </button>
    </aside>
  );
}


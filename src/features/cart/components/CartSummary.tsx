import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { money } from "@/shared/utils/formatters";
import {
  FulfilmentSelector,
  FulfilmentOption,
} from "@/features/checkout/components/FulfilmentSelector";

interface CartSummaryProps {
  subtotal: number;
  customerName: string;
  onCustomerNameChange: (name: string) => void;
  onFinish: (fulfilment: FulfilmentOption, customerName: string, cep: string) => void;
}

export function CartSummary({
  subtotal,
  customerName,
  onCustomerNameChange,
  onFinish,
}: CartSummaryProps) {
  const [fulfilment, setFulfilment] = useState<FulfilmentOption>("retirada");
  const [cep, setCep] = useState("");
  const canFinish =
    Boolean(customerName.trim()) &&
    (fulfilment !== "entrega" || cep.length === 8);

  const finish = () => {
    if (!canFinish) return;
    onFinish(fulfilment, customerName.trim(), cep);
  };

  return (
    <aside className="order-summary">
      <h2>Resumo do pedido</h2>

      <label className="customer-name-field">
        <span>Seu nome</span>
        <input
          value={customerName}
          onChange={(event) => onCustomerNameChange(event.target.value)}
          placeholder="Como podemos chamar você?"
          autoComplete="name"
          required
        />
      </label>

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

      <dl>
        <div>
          <dt>Subtotal estimado</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div>
          <dt>{fulfilment === "entrega" ? "Entrega" : "Retirada na loja"}</dt>
          <dd>{fulfilment === "entrega" ? "A calcular" : "Sem custo"}</dd>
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
        onClick={finish}
        disabled={!canFinish}
      >
        Finalizar pelo WhatsApp <ArrowRight size={18} />
      </button>
    </aside>
  );
}


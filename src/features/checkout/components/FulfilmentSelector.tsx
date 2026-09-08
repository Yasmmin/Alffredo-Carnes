import { Store, Truck } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";

export type FulfilmentOption = "entrega" | "retirada";

interface FulfilmentSelectorProps {
  value: FulfilmentOption;
  onChange: (value: FulfilmentOption) => void;
}

export function FulfilmentSelector({ value, onChange }: FulfilmentSelectorProps) {
  return (
    <div className="fulfilment">
      <span>Como deseja receber?</span>
      <RadioGroup
        value={value}
        onValueChange={(val) => {
          if (val === "entrega" || val === "retirada") onChange(val);
        }}
      >
        <label>
          <RadioGroupItem value="retirada" />
          <Store size={18} />
          <span>
            <strong>Retirada na loja</strong>
            <small>Ramiro Barcelos, 485</small>
          </span>
        </label>
        <label>
          <RadioGroupItem value="entrega" />
          <Truck size={18} />
          <span>
            <strong>Entrega</strong>
            <small>Frete calculado no atendimento</small>
          </span>
        </label>
      </RadioGroup>
    </div>
  );
}


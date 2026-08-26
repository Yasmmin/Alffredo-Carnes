import { Store, Truck } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";

interface FulfilmentSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function FulfilmentSelector({ value, onChange }: FulfilmentSelectorProps) {
  return (
    <div className="fulfilment">
      <span>Como deseja receber?</span>
      <RadioGroup value={value} onValueChange={(val) => val && onChange(val)}>
        <label>
          <RadioGroupItem value="entrega" />
          <Truck size={18} />
          <span>
            <strong>Entrega</strong>
            <small>Frete calculado no atendimento</small>
          </span>
        </label>
        <label>
          <RadioGroupItem value="retirada" />
          <Store size={18} />
          <span>
            <strong>Retirada na loja</strong>
            <small>Ramiro Barcelos, 485</small>
          </span>
        </label>
      </RadioGroup>
    </div>
  );
}


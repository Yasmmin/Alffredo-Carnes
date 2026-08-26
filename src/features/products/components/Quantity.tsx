import { Minus, Plus } from "lucide-react";

interface QuantityProps {
  value: number;
  onChange: (value: number) => void;
}

export function Quantity({ value, onChange }: QuantityProps) {
  return (
    <div className="quantity" aria-label="Quantidade">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        aria-label="Diminuir quantidade"
      >
        <Minus size={15} />
      </button>
      <span>{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label="Aumentar quantidade"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}


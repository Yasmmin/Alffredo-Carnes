import { ReactNode } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { CatalogFiltersState } from "../types/catalog";
import { categoryNames } from "../data/categories";

interface CatalogFiltersProps {
  filters: CatalogFiltersState;
  setFilters: React.Dispatch<React.SetStateAction<CatalogFiltersState>>;
}

export const emptyFilters: CatalogFiltersState = {
  category: "todos",
  occasion: "todas",
  type: "todos",
  price: "todos",
  availability: "disponiveis",
};

export function FilterFields({ filters, setFilters }: CatalogFiltersProps) {
  const set = (field: keyof CatalogFiltersState, value: string) =>
    setFilters((prev) => ({ ...prev, [field]: value }));

  const Field = ({
    label,
    field,
    children,
  }: {
    label: string;
    field: keyof CatalogFiltersState;
    children: ReactNode;
  }) => (
    <label className="filter-field">
      <span>{label}</span>
      <Select
        value={filters[field]}
        onValueChange={(value) => value && set(field, value)}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>{children}</SelectContent>
      </Select>
    </label>
  );

  return (
    <div className="filters-stack">
      <Field label="Categoria" field="category">
        <SelectItem value="todos">Todas</SelectItem>
        {Object.entries(categoryNames).map(([value, label]) => (
          <SelectItem value={value} key={value}>
            {label}
          </SelectItem>
        ))}
      </Field>
      <Field label="Ocasião" field="occasion">
        <SelectItem value="todas">Todas</SelectItem>
        <SelectItem value="Churrasco">Churrasco</SelectItem>
        <SelectItem value="Dia a dia">Dia a dia</SelectItem>
        <SelectItem value="Almoço em família">Almoço em família</SelectItem>
        <SelectItem value="Ocasião especial">Ocasião especial</SelectItem>
      </Field>
      <Field label="Tipo de corte" field="type">
        <SelectItem value="todos">Todos</SelectItem>
        <SelectItem value="Corte nobre">Cortes nobres</SelectItem>
        <SelectItem value="Corte para assar">Para assar</SelectItem>
        <SelectItem value="Temperado">Temperados</SelectItem>
        <SelectItem value="Kit">Kits</SelectItem>
      </Field>
      <Field label="Faixa de preço" field="price">
        <SelectItem value="todos">Todos os preços</SelectItem>
        <SelectItem value="ate40">Até R$ 40/kg</SelectItem>
        <SelectItem value="40a80">R$ 40 a R$ 80/kg</SelectItem>
        <SelectItem value="acima80">Acima de R$ 80/kg</SelectItem>
      </Field>
      <Field label="Disponibilidade" field="availability">
        <SelectItem value="todos">Todos</SelectItem>
        <SelectItem value="disponiveis">Disponíveis</SelectItem>
      </Field>
    </div>
  );
}


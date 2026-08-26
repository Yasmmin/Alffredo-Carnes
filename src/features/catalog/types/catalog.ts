import { ProductCategory } from "@/features/products/types/product";

export type OccasionType = "todas" | "Churrasco" | "Dia a dia" | "Almoço em família" | "Ocasião especial";

export type CutType = "todos" | "Corte nobre" | "Corte para assar" | "Temperado" | "Kit";

export type PriceRange = "todos" | "ate40" | "40a80" | "acima80";

export type AvailabilityFilter = "todos" | "disponiveis";

export interface CatalogFiltersState {
  category: string;
  occasion: string;
  type: string;
  price: string;
  availability: string;
}


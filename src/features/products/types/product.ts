export type ProductCategory =
  | "bovinos"
  | "suinos"
  | "aves"
  | "churrasco"
  | "kits"
  | "acompanhamentos";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  type: string;
  occasion: string;
  priceKg: number;
  oldPriceKg?: number;
  weight: number;
  weights: number[];
  available: boolean;
  featured?: boolean;
  badge?: string;
  imagePosition: string;
  image?: string;
}


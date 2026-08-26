export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "bovinos" | "suinos" | "aves" | "churrasco" | "kits" | "acompanhamentos";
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
};

export const products: Product[] = [
  { id: "picanha", slug: "picanha-angus-premium", name: "Picanha Angus Premium", category: "bovinos", type: "Corte nobre", occasion: "Churrasco", priceKg: 119.9, oldPriceKg: 139.9, weight: 1.1, weights: [0.9, 1.1, 1.3], available: true, featured: true, badge: "Mais vendido", imagePosition: "12% 42%" },
  { id: "entrecot", slug: "entrecot", name: "Entrecot", category: "bovinos", type: "Corte nobre", occasion: "Churrasco", priceKg: 79.9, oldPriceKg: 89.9, weight: 0.8, weights: [0.6, 0.8, 1], available: true, featured: true, badge: "Oferta", imagePosition: "34% 40%" },
  { id: "vazio", slug: "vazio", name: "Vazio", category: "bovinos", type: "Corte para assar", occasion: "Almoço em família", priceKg: 54.9, weight: 1.2, weights: [1, 1.2, 1.5], available: true, featured: true, imagePosition: "55% 42%" },
  { id: "costela", slug: "costela-premium", name: "Costela Premium", category: "churrasco", type: "Corte para assar", occasion: "Churrasco", priceKg: 49.9, oldPriceKg: 57.9, weight: 1.8, weights: [1.5, 1.8, 2.2], available: true, featured: true, badge: "Oferta", imagePosition: "78% 42%" },
  { id: "moida", slug: "carne-moida-acem", name: "Carne Moída de Acém", category: "bovinos", type: "Moída", occasion: "Dia a dia", priceKg: 34.9, weight: 0.5, weights: [0.5, 1], available: true, featured: true, imagePosition: "12% 68%" },
  { id: "sobrecoxa", slug: "sobrecoxa-temperada", name: "Sobrecoxa Temperada", category: "aves", type: "Temperado", occasion: "Dia a dia", priceKg: 24.9, oldPriceKg: 28.9, weight: 1, weights: [0.8, 1, 1.2], available: true, featured: true, badge: "Oferta", imagePosition: "35% 68%" },
  { id: "file", slug: "file-mignon", name: "Filé Mignon", category: "bovinos", type: "Corte nobre", occasion: "Ocasião especial", priceKg: 109.9, weight: 1, weights: [0.8, 1, 1.2], available: true, featured: true, imagePosition: "56% 68%" },
  { id: "linguica", slug: "linguica-artesanal", name: "Linguiça Artesanal", category: "suinos", type: "Linguiça", occasion: "Churrasco", priceKg: 29.9, weight: 0.6, weights: [0.6, 1], available: true, featured: true, imagePosition: "80% 68%" },
  { id: "bisteca", slug: "bisteca-suina", name: "Bisteca Suína", category: "suinos", type: "Corte para grelha", occasion: "Dia a dia", priceKg: 27.9, weight: 0.8, weights: [0.6, 0.8, 1], available: true, imagePosition: "20% 55%" },
  { id: "peito", slug: "peito-de-frango", name: "Peito de Frango", category: "aves", type: "Filé", occasion: "Dia a dia", priceKg: 26.9, weight: 1, weights: [0.5, 1], available: true, imagePosition: "68% 55%" },
  { id: "farofa", slug: "farofa-da-casa", name: "Farofa da Casa", category: "acompanhamentos", type: "Acompanhamento", occasion: "Churrasco", priceKg: 32.9, weight: 0.35, weights: [0.35], available: true, imagePosition: "86% 55%" },
  { id: "kit5", slug: "kit-churrasco-5-pessoas", name: "Kit Churrasco — 5 pessoas", category: "kits", type: "Kit", occasion: "Churrasco", priceKg: 45.97, weight: 3, weights: [3], available: true, badge: "Pronto para reunir", imagePosition: "46% 50%" },
];

export const categoryNames: Record<string, string> = {
  bovinos: "Bovinos",
  suinos: "Suínos",
  aves: "Aves",
  churrasco: "Churrasco",
  kits: "Kits",
  acompanhamentos: "Acompanhamentos",
};

export const money = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);


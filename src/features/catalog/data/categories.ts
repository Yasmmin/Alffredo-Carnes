import { ProductCategory } from "@/features/products/types/product";

export const categoryNames: Record<ProductCategory | string, string> = {
  bovinos: "Bovinos",
  suinos: "Suínos",
  aves: "Aves",
  churrasco: "Churrasco",
  kits: "Kits",
  acompanhamentos: "Acompanhamentos",
};

export const homeCategories = [
  ["bovinos", "Bovinos", "Cortes clássicos e nobres"],
  ["suinos", "Suínos", "Versatilidade para todo dia"],
  ["aves", "Aves", "Leves e práticas"],
  ["churrasco", "Churrasco", "Seleção para a brasa"],
  ["kits", "Kits", "Tudo na medida"],
  ["acompanhamentos", "Acompanhamentos", "Para completar a mesa"],
  ["ofertas", "Ofertas", "Escolhas especiais da semana"],
] as const;

export const momentCardsData = [
  ["Churrasco com os amigos", "Uma seleção certeira para acender a brasa.", "/categoria/churrasco", "moment--one"],
  ["Refeições do dia a dia", "Praticidade, sabor e variedade para a semana.", "/produtos", "moment--two"],
  ["Almoço em família", "Cortes especiais para reunir quem importa.", "/produtos", "moment--three"],
  ["Presentes e ocasiões especiais", "Escolhas que transformam a mesa.", "/categoria/kits", "moment--four"],
] as const;

export const kitsData = [
  ["Kit para 5 pessoas", "Picanha, vazio, linguiça e pão de alho", "3 kg", 219.9],
  ["Kit para 10 pessoas", "Picanha, costela, frango, linguiça e acompanhamentos", "6 kg", 399.9],
  ["Kit para 15 pessoas", "Seleção bovina, suína, aves e acompanhamentos", "9 kg", 579.9],
] as const;


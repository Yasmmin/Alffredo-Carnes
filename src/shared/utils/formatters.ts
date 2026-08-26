export const money = (value: number): string =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export const formatKg = (value: number): string =>
  `${value.toLocaleString("pt-BR")} kg`;


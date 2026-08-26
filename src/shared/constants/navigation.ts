export const categoryLinks = [
  ["bovinos", "Bovinos"],
  ["suinos", "Suínos"],
  ["aves", "Aves"],
  ["churrasco", "Churrasco"],
  ["kits", "Kits"],
  ["acompanhamentos", "Acompanhamentos"],
] as const;

export const navLinks = [
  ...categoryLinks.slice(0, 5).map(([slug, label]) => [`/categoria/${slug}`, label] as const),
  ["/ofertas", "Ofertas"] as const,
  ["/para-estabelecimentos", "Para estabelecimentos"] as const,
  ["/sobre", "Sobre"] as const,
] as const;

export const CONTACT_INFO = {
  phoneDisplay: "(51) 3224-3201",
  phoneRaw: "555132243201",
  whatsappOrdersDisplay: "(51) 99183-5544",
  whatsappOrdersRaw: "5551991835544",
  whatsappB2bDisplay: "(51) 98951-4608",
  whatsappB2bRaw: "5551989514608",
  storeAddress: "Rua Ramiro Barcelos, 485",
  distributionAddress: "Rua Ramiro Barcelos, 479",
  neighborhood: "Bairro Floresta",
  cityState: "Porto Alegre/RS",
  instagramUrl: "https://www.instagram.com/alffredocarnes/",
  googleMapsUrl: "https://maps.google.com/?q=Rua+Ramiro+Barcelos+485+Porto+Alegre",
} as const;


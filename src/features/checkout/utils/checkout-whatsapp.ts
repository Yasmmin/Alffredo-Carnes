import { whatsapp } from "@/shared/utils/whatsapp";
import { money } from "@/shared/utils/formatters";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { DetailedCartItem } from "@/features/cart/types/cart";

export function generateWhatsAppOrderUrl(
  items: DetailedCartItem[],
  subtotal: number,
  fulfilment: string,
  customerName?: string,
  cep?: string
): string {
  const lines = items.map(
    (item) =>
      `• ${item.quantity}x ${item.product.name} — ${item.weight.toLocaleString("pt-BR")} kg cada`
  );

  const name = customerName?.trim();
  const introduction = name
    ? `Olá! Sou o(a) ${name} e gostaria de finalizar este pedido na ALFFREDO:`
    : "Olá! Gostaria de finalizar este pedido na ALFFREDO:";
  const deliveryCep =
    fulfilment === "entrega" && cep?.trim() ? `\nCEP: ${cep.trim()}` : "";
  const message = `${introduction}\n\n${lines.join(
    "\n"
  )}\n\nSubtotal estimado: ${money(subtotal)}\nOpção: ${
    fulfilment === "entrega" ? "Entrega" : "Retirada na loja"
  }.${deliveryCep}`;

  return whatsapp(CONTACT_INFO.whatsappOrdersRaw, message);
}


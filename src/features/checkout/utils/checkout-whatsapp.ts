import { whatsapp } from "@/shared/utils/whatsapp";
import { money } from "@/shared/utils/formatters";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { DetailedCartItem } from "@/features/cart/types/cart";

export function generateWhatsAppOrderUrl(
  items: DetailedCartItem[],
  subtotal: number,
  fulfilment: string
): string {
  const lines = items.map(
    (item) =>
      `• ${item.quantity}x ${item.product.name} — ${item.weight.toLocaleString("pt-BR")} kg cada`
  );

  const message = `Olá! Gostaria de finalizar este pedido na ALFFREDO:\n\n${lines.join(
    "\n"
  )}\n\nSubtotal estimado: ${money(subtotal)}\nOpção: ${
    fulfilment === "entrega" ? "Entrega" : "Retirada na loja"
  }.`;

  return whatsapp(CONTACT_INFO.whatsappOrdersRaw, message);
}


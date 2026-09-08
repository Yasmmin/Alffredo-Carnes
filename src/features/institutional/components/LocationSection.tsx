import { ArrowRight, Phone, Store, Truck, MessageCircle } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { whatsapp } from "@/shared/utils/whatsapp";
import { CONTACT_INFO } from "@/shared/constants/navigation";

export function LocationSection() {
  const contacts = [
    { icon: Store, label: "Visite nossa loja", title: CONTACT_INFO.storeAddress, hours: "Seg. a sáb.: 9h às 20h · Dom.: 9h às 13h", detail: "Bairro Floresta — Porto Alegre/RS", href: CONTACT_INFO.googleMapsUrl, external: true },
    { icon: Truck, label: "Distribuidora", title: CONTACT_INFO.distributionAddress, hours: "Seg. a sex.: 7h às 12h e 14h às 17h", detail: CONTACT_INFO.whatsappB2bDisplay, href: whatsapp(CONTACT_INFO.whatsappB2bRaw, "Olá! Gostaria de falar com a distribuição da ALFFREDO."), external: true },
    { icon: Phone, label: "Precisa de ajuda?", title: CONTACT_INFO.phoneDisplay, hours: "Converse com nossa equipe.", detail: "Pedidos, cortes e quantidades.", href: `tel:+${CONTACT_INFO.phoneRaw}`, external: false },
  ];
  return (
    <section className="home-contact" aria-label="Contatos e atendimento ALFFREDO">
      <div className="shell home-contact__rail">
        {contacts.map(({ icon: Icon, label, title, hours, detail, href, external }) => (
          <a className="home-contact__card" key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
            <span className="home-contact__icon"><Icon size={22} aria-hidden="true" /></span>
            <span className="home-contact__copy">
              <small>{label}</small><strong>{title}</strong><span>{hours}</span><span>{detail}</span>
            </span>
            <ArrowRight className="home-contact__arrow" size={18} aria-hidden="true" />
          </a>
        ))}
      </div>
      <div className="shell home-contact__actions">
        <a className="button button--gold" href={whatsapp(CONTACT_INFO.whatsappOrdersRaw, "Olá! Gostaria de falar com o atendimento da loja ALFFREDO.")} target="_blank" rel="noreferrer">
          <MessageCircle size={18} aria-hidden="true" /> Ir para o WhatsApp
        </a>
        <Link className="button button--outline-dark" href="/atendimento">
          Ver atendimento <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

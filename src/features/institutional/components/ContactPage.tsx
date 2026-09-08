import {
  ArrowRight,
  Check,
  Clock3,
  Camera,
  MapPin,
  MessageCircle,
  Phone,
  Store,
  Truck,
} from "lucide-react";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { whatsapp } from "@/shared/utils/whatsapp";

const storeWhatsapp = whatsapp(
  CONTACT_INFO.whatsappOrdersRaw,
  "Olá! Gostaria de falar com o atendimento da loja ALFFREDO.",
);

const distributionWhatsapp = whatsapp(
  CONTACT_INFO.whatsappB2bRaw,
  "Olá! Gostaria de falar com a distribuição da ALFFREDO.",
);

const quickContacts = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT_INFO.whatsappOrdersDisplay,
    helper: "Pedidos e dúvidas",
    href: storeWhatsapp,
    external: true,
  },
  {
    icon: Phone,
    label: "Telefone",
    value: CONTACT_INFO.phoneDisplay,
    helper: "Atendimento geral",
    href: `tel:+${CONTACT_INFO.phoneRaw}`,
    external: false,
  },
  {
    icon: Camera,
    label: "Instagram",
    value: "@alffredocarnes",
    helper: "Novidades da casa",
    href: CONTACT_INFO.instagramUrl,
    external: true,
  },
  {
    icon: Clock3,
    label: "Horário da loja",
    value: "Seg. a sáb.: 9h às 20h",
    helper: "Domingo: 9h às 13h",
  },
] as const;

const serviceOptions = [
  {
    icon: Store,
    eyebrow: "Para sua casa",
    title: "Atendimento para a loja",
    description:
      "Conte com nossa equipe para escolher cortes, ajustar quantidades e organizar seu pedido com todo o cuidado.",
    image: "/images/cortes-alffredo.png",
    imageAlt: "Seleção de carnes disponíveis na loja ALFFREDO",
    items: ["Informações sobre produtos", "Pedidos e encomendas", "Retirada e delivery"],
    href: storeWhatsapp,
    cta: "Falar com a loja",
  },
  {
    icon: Truck,
    eyebrow: "Para o seu negócio",
    title: "Atendimento para distribuição",
    description:
      "Fornecimento especializado para restaurantes, mercados e cozinhas profissionais, com logística refrigerada.",
    image: "/images/distribuicao-alffredo.png",
    imageAlt: "Equipe ALFFREDO preparando uma entrega refrigerada",
    items: ["Vendas e orçamentos", "Pedidos recorrentes", "Logística e entregas"],
    href: distributionWhatsapp,
    cta: "Falar com a distribuição",
  },
] as const;

export function ContactPage() {
  return (
    <main className="service-page">
      <section className="service-hero" aria-labelledby="service-hero-title">
        <img
          className="service-hero__image"
          src="/images/sobre-hero.png"
          alt=""
          width="1672"
          height="941"
          fetchPriority="high"
          aria-hidden="true"
        />
        <div className="service-hero__shade" />
        <div className="shell service-hero__content">
          <p className="eyebrow eyebrow--light">Atendimento ALFFREDO</p>
          <h1 id="service-hero-title">Estamos prontos para atender você.</h1>
          <p>
            Encontre o canal certo para fazer seu pedido, visitar nossa loja ou
            conversar sobre o abastecimento do seu negócio.
          </p>
          <div className="service-hero__actions">
            <a className="button button--gold" href={storeWhatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              Ir para o WhatsApp
            </a>
            <a className="button button--outline-light" href="#localizacao">
              <MapPin size={18} aria-hidden="true" />
              Ver localização
            </a>
          </div>
        </div>
      </section>

      <section className="contact-quick" aria-labelledby="contact-quick-title">
        <h2 id="contact-quick-title" className="sr-only">Contatos rápidos</h2>
        <div className="shell contact-quick__grid">
          {quickContacts.map(({ icon: Icon, label, value, helper, ...contact }) => {
            const content = (
              <>
                <span className="contact-quick__icon"><Icon size={22} aria-hidden="true" /></span>
                <span className="contact-quick__copy">
                  <small>{label}</small>
                  <strong>{value}</strong>
                  <span>{helper}</span>
                </span>
                {"href" in contact && <ArrowRight className="contact-quick__arrow" size={16} aria-hidden="true" />}
              </>
            );

            if ("href" in contact) {
              return (
                <a
                  href={contact.href}
                  key={label}
                  target={contact.external ? "_blank" : undefined}
                  rel={contact.external ? "noreferrer" : undefined}
                  aria-label={`${label}: ${value}`}
                >
                  {content}
                </a>
              );
            }

            return <div key={label}>{content}</div>;
          })}
        </div>
      </section>

      <section className="service-options" aria-labelledby="service-options-title">
        <div className="shell">
          <div className="service-heading">
            <p className="eyebrow">Como podemos ajudar?</p>
            <h2 id="service-options-title">Escolha o atendimento ideal para você.</h2>
            <p>Direcionamos sua conversa para a equipe certa desde o primeiro contato.</p>
          </div>

          <div className="service-options__grid">
            {serviceOptions.map(({ icon: Icon, ...option }) => (
              <article className="service-option" key={option.title}>
                <div className="service-option__image">
                  <img src={option.image} alt={option.imageAlt} width="1536" height="1024" loading="lazy" />
                </div>
                <div className="service-option__content">
                  <div className="service-option__title">
                    <Icon size={25} aria-hidden="true" />
                    <div>
                      <p className="eyebrow">{option.eyebrow}</p>
                      <h3>{option.title}</h3>
                    </div>
                  </div>
                  <p>{option.description}</p>
                  <ul>
                    {option.items.map((item) => (
                      <li key={item}><Check size={15} aria-hidden="true" /> {item}</li>
                    ))}
                  </ul>
                  <a className="button button--wine" href={option.href} target="_blank" rel="noreferrer">
                    {option.cta} <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-location" id="localizacao" aria-labelledby="contact-location-title">
        <div className="contact-location__heading shell">
          <p className="eyebrow">Onde estamos</p>
          <h2 id="contact-location-title">No bairro Floresta, em Porto Alegre.</h2>
          <p>Loja e distribuição lado a lado para atender sua casa ou seu negócio.</p>
        </div>

        <div className="contact-map">
          <iframe
            title="Mapa da loja ALFFREDO Carnes na Rua Ramiro Barcelos, 485"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-51.2189752%2C-30.0295688%2C-51.2029752%2C-30.0175688&layer=mapnik&marker=-30.0235688%2C-51.2109752"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div className="shell contact-map__overlay-wrap">
            <aside className="contact-map__card" aria-label="Endereço e horários">
              <span className="contact-map__pin"><MapPin size={24} aria-hidden="true" /></span>
              <p className="eyebrow">Visite a ALFFREDO</p>
              <h3>{CONTACT_INFO.storeAddress}</h3>
              <p>{CONTACT_INFO.neighborhood} — {CONTACT_INFO.cityState}</p>
              <dl>
                <div><dt>Loja</dt><dd>Seg. a sáb.: 9h às 20h<br />Dom.: 9h às 13h</dd></div>
                <div><dt>Distribuição</dt><dd>Seg. a sex.: 7h às 12h<br />e 14h às 17h</dd></div>
              </dl>
              <a className="button button--wine" href={CONTACT_INFO.googleMapsUrl} target="_blank" rel="noreferrer">
                Abrir rota no mapa <ArrowRight size={16} aria-hidden="true" />
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="contact-final-cta" aria-labelledby="contact-final-title">
        <img src="/images/sobre-hero.png" alt="" width="1672" height="941" loading="lazy" aria-hidden="true" />
        <div className="contact-final-cta__shade" />
        <div className="shell contact-final-cta__content">
          <span className="contact-final-cta__icon"><MessageCircle size={28} aria-hidden="true" /></span>
          <div>
            <p className="eyebrow eyebrow--light">Atendimento direto</p>
            <h2 id="contact-final-title">Prefere conversar agora?</h2>
            <p>Nossa equipe ajuda você a encontrar a melhor solução.</p>
          </div>
          <a className="button button--gold" href={storeWhatsapp} target="_blank" rel="noreferrer">
            Ir para o WhatsApp <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}

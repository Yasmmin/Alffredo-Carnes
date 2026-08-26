import { ArrowRight, ChevronRight, Phone, ShoppingBag, Truck } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { whatsapp } from "@/shared/utils/whatsapp";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { LocationSection } from "./LocationSection";

export function ContactPage() {
  return (
    <main className="page-main">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Trilha de navegação">
          <Link href="/">Início</Link>
          <ChevronRight size={14} />
          <span>Contato</span>
        </nav>

        <div className="simple-page-heading">
          <p className="eyebrow">Fale com a ALFFREDO</p>
          <h1>Como podemos ajudar?</h1>
          <p>Escolha o canal de atendimento de acordo com o que você precisa.</p>
        </div>

        <div className="contact-cards">
          <article>
            <ShoppingBag />
            <h2>Loja e delivery</h2>
            <p>Pedidos, cortes, quantidades e entrega para o consumidor final.</p>
            <a
              href={whatsapp(
                CONTACT_INFO.whatsappOrdersRaw,
                "Olá! Gostaria de atendimento da loja e delivery da ALFFREDO."
              )}
              target="_blank"
              rel="noreferrer"
            >
              {CONTACT_INFO.whatsappOrdersDisplay} <ArrowRight size={16} />
            </a>
          </article>

          <article>
            <Truck />
            <h2>Distribuição</h2>
            <p>Atendimento comercial para restaurantes e cozinhas profissionais.</p>
            <a
              href={whatsapp(
                CONTACT_INFO.whatsappB2bRaw,
                "Olá! Gostaria de falar com a distribuição da ALFFREDO."
              )}
              target="_blank"
              rel="noreferrer"
            >
              {CONTACT_INFO.whatsappB2bDisplay} <ArrowRight size={16} />
            </a>
          </article>

          <article>
            <Phone />
            <h2>Telefone</h2>
            <p>Atendimento geral durante os horários de funcionamento.</p>
            <a href={`tel:+${CONTACT_INFO.phoneRaw}`}>
              {CONTACT_INFO.phoneDisplay} <ArrowRight size={16} />
            </a>
          </article>
        </div>
      </div>

      <LocationSection />
    </main>
  );
}


import { Phone, Store, Truck } from "lucide-react";
import { whatsapp } from "@/shared/utils/whatsapp";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { SectionTitle } from "@/shared/components/SectionTitle";

export function LocationSection() {
  return (
    <section className="section location-section">
      <div className="shell">
        <SectionTitle
          eyebrow="Estamos no bairro Floresta"
          title="Loja, distribuição e atendimento"
        />
        <div className="location-grid">
          <article>
            <Store />
            <p className="eyebrow">Loja</p>
            <h3>{CONTACT_INFO.storeAddress}</h3>
            <p>{CONTACT_INFO.neighborhood} — {CONTACT_INFO.cityState}</p>
            <p>
              <strong>Segunda a sábado:</strong> 9h às 20h
              <br />
              <strong>Domingo:</strong> 9h às 13h
            </p>
            <a
              className="button button--wine"
              href={CONTACT_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Abrir no mapa
            </a>
          </article>

          <article>
            <Truck />
            <p className="eyebrow">Distribuidora</p>
            <h3>{CONTACT_INFO.distributionAddress}</h3>
            <p>{CONTACT_INFO.neighborhood} — {CONTACT_INFO.cityState}</p>
            <p>
              <strong>Segunda a sexta:</strong> 7h às 12h
              <br />e 14h às 17h
            </p>
            <a
              className="button button--dark"
              href={whatsapp(
                CONTACT_INFO.whatsappB2bRaw,
                "Olá! Gostaria de falar com a distribuição da ALFFREDO."
              )}
              target="_blank"
              rel="noreferrer"
            >
              Chamar no WhatsApp
            </a>
          </article>

          <aside>
            <Phone />
            <h3>Precisa de ajuda?</h3>
            <p>Nossa equipe ajuda você a escolher cortes e quantidades.</p>
            <a href={`tel:+${CONTACT_INFO.phoneRaw}`}>{CONTACT_INFO.phoneDisplay}</a>
            <a
              href={whatsapp(
                CONTACT_INFO.whatsappOrdersRaw,
                "Olá! Gostaria de ajuda para escolher meu pedido."
              )}
              target="_blank"
              rel="noreferrer"
            >
              {CONTACT_INFO.whatsappOrdersDisplay}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}


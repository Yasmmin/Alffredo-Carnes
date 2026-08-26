import { ArrowRight } from "lucide-react";
import { whatsapp } from "@/shared/utils/whatsapp";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { SectionTitle } from "@/shared/components/SectionTitle";
import { businessBenefits, servedSegments } from "../data/establishments-data";
import { InterestForm } from "./InterestForm";

export function EstablishmentsPage() {
  return (
    <main>
      <section className="inner-hero b2b-hero">
        <img
          src="/images/distribuicao-alffredo.png"
          alt="Distribuição refrigerada para estabelecimentos"
        />
        <div className="inner-hero__overlay" />
        <div className="shell">
          <p className="eyebrow eyebrow--light">ALFFREDO para empresas</p>
          <h1>Fornecimento que acompanha o ritmo do seu negócio.</h1>
          <p>
            Cortes, beneficiamento e distribuição para cozinhas profissionais, com
            atendimento comercial próximo e frota frigorificada.
          </p>
          <a
            className="button button--gold"
            href={whatsapp(
              CONTACT_INFO.whatsappB2bRaw,
              "Olá! Gostaria de informações sobre o fornecimento da ALFFREDO para meu estabelecimento."
            )}
            target="_blank"
            rel="noreferrer"
          >
            Falar com a distribuição
          </a>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="Estrutura e experiência"
            title="Parceiros de quem serve qualidade"
          />
          <div className="business-benefits">
            {businessBenefits.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="served">
            <p className="eyebrow">Quem atendemos</p>
            {servedSegments.map((name) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="shell interest-grid">
          <div>
            <p className="eyebrow">Atendimento comercial</p>
            <h2>Conte um pouco sobre o seu estabelecimento.</h2>
            <p>
              Nesta primeira versão, o envio é uma simulação. Nossa equipe
              comercial também atende diretamente pelo WhatsApp.
            </p>
            <a
              className="text-link"
              href={whatsapp(
                CONTACT_INFO.whatsappB2bRaw,
                "Olá! Gostaria de conversar sobre fornecimento para meu estabelecimento."
              )}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp da distribuição: {CONTACT_INFO.whatsappB2bDisplay}{" "}
              <ArrowRight size={16} />
            </a>
          </div>
          <InterestForm />
        </div>
      </section>
    </main>
  );
}


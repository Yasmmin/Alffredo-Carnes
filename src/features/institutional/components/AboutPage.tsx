import { Beef, ShieldCheck, Truck } from "lucide-react";
import { Link } from "@/app/routes/Link";

export function AboutPage() {
  return (
    <main>
      <section className="inner-hero about-hero">
        <img
          src="/images/hero-alffredo.png"
          alt="Cortes selecionados que representam a história da ALFFREDO"
        />
        <div className="inner-hero__overlay" />
        <div className="shell">
          <p className="eyebrow eyebrow--light">Sobre a ALFFREDO</p>
          <h1>Tradição, procedência e cuidado desde os anos 1960.</h1>
        </div>
      </section>

      <section className="section">
        <div className="shell editorial-grid">
          <div>
            <p className="eyebrow">Nossa história</p>
            <h2>Uma casa de carnes que cresceu junto com Porto Alegre.</h2>
          </div>
          <div>
            <p>
              Há mais de 60 anos, a ALFFREDO trabalha com o corte, beneficiamento e
              distribuição de carnes bovinas, suínas e de aves. A história da
              empresa está ligada ao bairro Floresta e a uma relação próxima com
              famílias, restaurantes e cozinhas profissionais.
            </p>
            <p>
              A operação reúne loja e distribuidora em estrutura própria de
              aproximadamente 850 m². O trabalho segue padrões sanitários, com
              registro regular no S.I.M. sob o nº 039-E e responsabilidade técnica
              multidisciplinar envolvendo médico-veterinário, nutricionista e
              engenheiro de alimentos.
            </p>
          </div>
        </div>

        <div className="about-cards">
          <article>
            <Beef />
            <h3>Especialização em cortes</h3>
            <p>Seleção, preparo e orientação para diferentes momentos e operações.</p>
          </article>
          <article>
            <ShieldCheck />
            <h3>Compromisso sanitário</h3>
            <p>Processos acompanhados por responsabilidade técnica multidisciplinar.</p>
          </article>
          <article>
            <Truck />
            <h3>Frota refrigerada</h3>
            <p>Delivery e distribuição com veículos frigorificados próprios.</p>
          </article>
        </div>
      </section>

      <section className="section section--charcoal">
        <div className="shell about-cta">
          <div>
            <p className="eyebrow eyebrow--light">Duas frentes, o mesmo cuidado</p>
            <h2>Da mesa de casa à cozinha profissional.</h2>
            <p>
              A ALFFREDO atende o consumidor final na loja e no delivery, além de
              oferecer fornecimento regular para estabelecimentos.
            </p>
          </div>
          <div>
            <Link className="button button--gold" href="/produtos">
              Comprar para casa
            </Link>
            <Link className="button button--gold-outline" href="/para-estabelecimentos">
              Conhecer a distribuição
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}


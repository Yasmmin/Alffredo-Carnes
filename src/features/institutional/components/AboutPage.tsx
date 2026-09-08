import {
  ArrowRight,
  Beef,
  Building2,
  HeartHandshake,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { Link } from "@/app/routes/Link";
import { CONTACT_INFO } from "@/shared/constants/navigation";

const faqs = [
  ["Quais regiões vocês atendem com delivery?", "Atendemos Porto Alegre e região. Consulte a disponibilidade para o seu endereço pelo WhatsApp."],
  ["Vocês trabalham com cortes personalizados?", "Sim. A equipe orienta a melhor apresentação e o preparo conforme a disponibilidade de cada corte."],
  ["Como funciona o fornecimento para empresas?", "O atendimento comercial organiza volumes, frequência e logística refrigerada para cada estabelecimento."],
  ["Quais formas de pagamento são aceitas?", "As condições disponíveis são confirmadas pela equipe no fechamento do pedido."],
  ["Como é feito o controle de qualidade?", "Os processos seguem padrões sanitários e contam com responsabilidade técnica multidisciplinar."],
] as const;

const productStripItems = ["hero", "beef", "pork", "chicken", "sausage", "service"] as const;

export function AboutPage() {
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappOrdersRaw}`;

  return (
    <main className="about-page">
      <section className="about-showcase" aria-labelledby="about-showcase-title">
        <img
          src="/images/sobre-hero.png"
          alt=""
          width="1672"
          height="941"
          fetchPriority="high"
          aria-hidden="true"
        />
        <div className="about-showcase__shade" />
        <div className="shell about-showcase__content">
          <p className="eyebrow eyebrow--light">Mais de 60 anos de tradição</p>
          <h1 id="about-showcase-title">Uma casa de carnes que cresceu junto com Porto Alegre.</h1>
          <span className="about-showcase__ornament" aria-hidden="true" />
          <p>
            Há mais de 60 anos, a ALFFREDO trabalha com corte, beneficiamento e
            distribuição de carnes bovinas, suínas e de aves. Qualidade que se
            mantém, relações que se constroem e compromisso que se renova todos os dias.
          </p>
        </div>
      </section>

      <section className="about-history" aria-labelledby="about-history-title">
        <div className="shell about-history__grid">
          <div className="about-history__copy">
            <p className="eyebrow">Nossa história</p>
            <h2 id="about-history-title">Tradição que acompanha Porto Alegre.</h2>
            <p>
              Há mais de 60 anos, a ALFFREDO atua no corte, beneficiamento e
              distribuição de carnes. Nascida no bairro Floresta e construída
              com seriedade, a empresa se tornou referência pela qualidade de seus
              produtos e pelo relacionamento de confiança com clientes, famílias e parceiros.
            </p>
            <a className="button button--wine" href={CONTACT_INFO.googleMapsUrl} target="_blank" rel="noreferrer">
              Conheça nossa loja <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="about-history__image">
            <img
              src="/images/distribuicao-alffredo.png"
              alt="Equipe ALFFREDO preparando uma entrega refrigerada"
              width="1536"
              height="1024"
              loading="lazy"
            />
            <div className="about-history__stamp">
              <span>Desde</span>
              <strong>1963</strong>
              <small>Raízes fortes.<br />Futuro em movimento.</small>
            </div>
          </div>
        </div>
      </section>

      <div className="about-product-strip" aria-hidden="true">
        <div className="about-product-strip__track">
          {[0, 1].map((group) => (
            <div className="about-product-strip__group" key={group}>
              {productStripItems.map((item, index) => (
                <div className={`about-product-strip__item about-product-strip__item--${index + 1}`} key={`${group}-${item}`}>
                  <img src={index % 2 === 0 ? "/images/hero-alffredo.png" : "/images/cortes-alffredo.png"} alt="" loading="lazy" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="about-solutions" aria-labelledby="about-solutions-title">
        <div className="shell">
          <div className="about-section-heading about-section-heading--light">
            <p className="eyebrow eyebrow--light">Soluções para quem valoriza qualidade</p>
            <h2 id="about-solutions-title">Da mesa de casa à cozinha profissional.</h2>
          </div>
          <div className="about-solutions__grid">
            <article>
              <ShoppingBag aria-hidden="true" />
              <div><h3>Loja &amp; Delivery</h3><p>Cortes para o dia a dia, kits prontos e entregas refrigeradas em Porto Alegre.</p></div>
              <Link href="/produtos">Ver loja <ArrowRight size={14} aria-hidden="true" /></Link>
            </article>
            <article>
              <UtensilsCrossed aria-hidden="true" />
              <div><h3>Churrasco &amp; Kits</h3><p>Seleções especiais para churrascos, encontros e ocasiões marcantes.</p></div>
              <Link href="/categoria/kits">Ver kits <ArrowRight size={14} aria-hidden="true" /></Link>
            </article>
            <article>
              <Building2 aria-hidden="true" />
              <div><h3>Distribuição</h3><p>Abastecimento para mercados, restaurantes e cozinhas profissionais.</p></div>
              <Link href="/para-estabelecimentos">Saiba mais <ArrowRight size={14} aria-hidden="true" /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="about-process" aria-labelledby="about-process-title">
        <img src="/images/sobre-processo.png" alt="" width="2172" height="724" loading="lazy" aria-hidden="true" />
        <div className="shell about-process__panel">
          <div className="about-section-heading">
            <p className="eyebrow">Do corte certo ao cuidado completo</p>
            <h2 id="about-process-title">Nosso processo, do início ao fim.</h2>
          </div>
          <div className="about-process__grid">
            <div><Beef aria-hidden="true" /><strong>Seleção rigorosa</strong><span>Matéria-prima selecionada com padrão e origem.</span></div>
            <div><UtensilsCrossed aria-hidden="true" /><strong>Corte com expertise</strong><span>Cortes precisos feitos por quem entende do ofício.</span></div>
            <div><ShieldCheck aria-hidden="true" /><strong>Controle de qualidade</strong><span>Processos sanitários e técnicos em cada etapa.</span></div>
            <div><PackageCheck aria-hidden="true" /><strong>Logística própria</strong><span>Frota refrigerada para preservar frescor e segurança.</span></div>
            <div><HeartHandshake aria-hidden="true" /><strong>Atendimento que fica</strong><span>Relacionamentos que constroem histórias.</span></div>
          </div>
        </div>
      </section>

      <section className="about-faq" aria-labelledby="about-faq-title">
        <div className="shell about-faq__grid">
          <div>
            <p className="eyebrow">Tire suas dúvidas</p>
            <h2 id="about-faq-title">Perguntas frequentes</h2>
            <div className="about-faq__list">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}<span aria-hidden="true">+</span></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="about-help">
            <img src="/images/hero-alffredo.png" alt="Cortes bovinos selecionados pela ALFFREDO" loading="lazy" />
            <div>
              <MessageCircle aria-hidden="true" />
              <h3>Ainda tem dúvidas?</h3>
              <p>Fale com nossa equipe pelo WhatsApp.</p>
              <a className="button button--light" href={whatsappUrl} target="_blank" rel="noreferrer">Ir para o WhatsApp</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="about-news" aria-labelledby="about-news-title">
        <img src="/images/sobre-hero.png" alt="" aria-hidden="true" loading="lazy" />
        <div className="shell about-news__content">
          <div>
            <p className="eyebrow eyebrow--light">Continue perto da ALFFREDO</p>
            <h2 id="about-news-title">Receba ofertas e novidades com exclusividade.</h2>
            <p>Acompanhe promoções, cortes especiais e novidades da casa.</p>
          </div>
          <div className="about-news__actions">
            <a className="button button--gold" href={CONTACT_INFO.instagramUrl} target="_blank" rel="noreferrer">Acompanhar novidades</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={20} aria-hidden="true" /> Quero falar agora</a>
          </div>
        </div>
      </section>
    </main>
  );
}

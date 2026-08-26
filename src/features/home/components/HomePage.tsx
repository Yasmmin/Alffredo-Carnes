import { ArrowRight, Beef, Clock3, ShieldCheck, Snowflake, Truck, Users } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { whatsapp } from "@/shared/utils/whatsapp";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { SectionTitle } from "@/shared/components/SectionTitle";
import { Product } from "@/features/products/types/product";
import { products } from "@/features/products/data/products";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { CategoryRail } from "@/features/catalog/components/CategoryRail";
import { MomentGrid } from "@/features/catalog/components/MomentGrid";
import { KitsSection } from "@/features/catalog/components/KitsSection";
import { LocationSection } from "@/features/institutional/components/LocationSection";

interface HomePageProps {
  onAdd: (product: Product, weight?: number, quantity?: number) => void;
}

export function HomePage({ onAdd }: HomePageProps) {
  const benefits = [
    [Clock3, "Mais de 60 anos", "de experiência"],
    [Beef, "Cortes", "selecionados"],
    [Snowflake, "Entrega", "refrigerada"],
    [ShieldCheck, "Responsabilidade", "técnica"],
    [Users, "Atendimento", "especializado"],
  ] as const;

  const instagramItems = [
    "Cortes selecionados",
    "Churrasco",
    "Produtos",
    "Ofertas",
    "Bastidores da loja",
    "Sugestões de preparo",
  ];

  return (
    <main>
      <section className="hero">
        <img
          src="/images/hero-alffredo.png"
          alt="Cortes selecionados apresentados sobre bancada escura"
        />
        <div className="hero-overlay" />
        <div className="shell hero-content">
          <p className="eyebrow eyebrow--light">Desde os anos 1960 • Porto Alegre</p>
          <h1>Mais de 60 anos de tradição em cada corte.</h1>
          <p>
            Carnes selecionadas, procedência e cuidado para a sua mesa ou
            estabelecimento.
          </p>
          <div className="hero-actions">
            <Link className="button button--wine" href="/produtos">
              Comprar agora <ArrowRight size={18} />
            </Link>
            <a
              className="button button--outline-light"
              href={whatsapp(
                CONTACT_INFO.whatsappOrdersRaw,
                "Olá! Gostaria de fazer um pedido na ALFFREDO."
              )}
              target="_blank"
              rel="noreferrer"
            >
              Pedir pelo WhatsApp
            </a>
          </div>
          <span className="hero-note">
            <Truck size={17} /> Delivery com veículos frigorificados.
          </span>
        </div>
      </section>

      <section className="section categories-section">
        <div className="shell">
          <SectionTitle
            eyebrow="Escolha por categoria"
            title="Encontre o corte ideal"
            action={
              <Link className="text-link" href="/produtos">
                Ver todos <ArrowRight size={16} />
              </Link>
            }
          />
          <CategoryRail />
        </div>
      </section>

      <section className="section section--cream">
        <div className="shell">
          <SectionTitle
            eyebrow="Preço especial, qualidade de sempre"
            title="Ofertas da semana"
            action={
              <Link className="text-link" href="/ofertas">
                Ver ofertas <ArrowRight size={16} />
              </Link>
            }
          />
          <p className="demo-note">
            Produtos e valores demonstrativos para esta primeira versão.
          </p>
          <ProductGrid
            items={products.filter((product) => product.featured).slice(0, 8)}
            onAdd={onAdd}
          />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="Para cada ocasião"
            title="Escolha pelo momento"
          />
          <MomentGrid />
        </div>
      </section>

      <KitsSection />

      <section className="benefits">
        <div className="shell">
          {benefits.map(([Icon, top, bottom]) => {
            const I = Icon as typeof Clock3;
            return (
              <div key={String(top)}>
                <I />
                <p>
                  <strong>{top}</strong>
                  <span>{bottom}</span>
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section story">
        <div className="shell story-grid">
          <div className="story-image">
            <img
              src="/images/cortes-alffredo.png"
              alt="Seleção de carnes da ALFFREDO"
            />
            <span>
              Porto Alegre
              <br />
              Rio Grande do Sul
            </span>
          </div>
          <div>
            <p className="eyebrow">Nossa história</p>
            <h2>Tradição que acompanha Porto Alegre.</h2>
            <p>
              Há mais de 60 anos, a ALFFREDO atua no corte, beneficiamento e
              distribuição de carnes bovinas, suínas e de aves. Da loja física ao
              atendimento de restaurantes e cozinhas profissionais, cada produto
              é preparado com cuidado, procedência e respeito aos padrões
              sanitários.
            </p>
            <div className="button-row">
              <Link className="button button--dark" href="/sobre">
                Conheça nossa história
              </Link>
              <a
                className="button button--outline-dark"
                href={CONTACT_INFO.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visite nossa loja
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="b2b-teaser">
        <img
          src="/images/distribuicao-alffredo.png"
          alt="Operação de distribuição refrigerada"
        />
        <div className="b2b-teaser__overlay" />
        <div className="shell">
          <div>
            <p className="eyebrow eyebrow--light">Distribuição especializada</p>
            <h2>Qualidade ALFFREDO no seu estabelecimento.</h2>
            <p>
              Conte com fornecimento especializado, atendimento comercial e
              entregas em veículos frigorificados para restaurantes, bares, pubs,
              churrascarias, lancherias e cozinhas profissionais.
            </p>
            <Link className="button button--gold" href="/para-estabelecimentos">
              Falar com a distribuição <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section instagram">
        <div className="shell">
          <SectionTitle
            eyebrow="@alffredocarnes"
            title="Acompanhe a ALFFREDO"
            action={
              <a
                className="text-link"
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Seguir no Instagram <ArrowRight size={16} />
              </a>
            }
          />
          <div className="instagram-grid">
            {instagramItems.map((label, index) => (
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                key={label}
              >
                <img
                  src={
                    [
                      "/images/hero-alffredo.png",
                      "/images/cortes-alffredo.png",
                      "/images/distribuicao-alffredo.png",
                    ][index % 3]
                  }
                  alt={label}
                />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <LocationSection />
    </main>
  );
}


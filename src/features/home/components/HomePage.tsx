import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, Truck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "@/app/routes/Link";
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

function DistributionBackgroundVideo({ reduceMotion }: { reduceMotion: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || reduceMotion || isPaused) {
      video?.pause();
      return;
    }

    const playVideo = () => {
      void video.play().catch(() => undefined);
    };

    if (!("IntersectionObserver" in window)) {
      playVideo();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          playVideo();
        } else {
          video.pause();
        }
      },
      { rootMargin: "180px 0px", threshold: 0.08 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [isPaused, reduceMotion]);

  return (
    <>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster="/images/distribuicao-alffredo.png"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/videos/distribuicao-alffredo.mp4" type="video/mp4" />
      </video>
      {!reduceMotion && (
        <button
          className="b2b-teaser__video-control"
          type="button"
          aria-label={isPaused ? "Reproduzir vídeo de fundo" : "Pausar vídeo de fundo"}
          aria-pressed={isPaused}
          title={isPaused ? "Reproduzir vídeo" : "Pausar vídeo"}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          {isPaused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}

export function HomePage({ onAdd }: HomePageProps) {
  const reduceMotion = useReducedMotion();
  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = heroVideoRef.current;

    if (!video || reduceMotion) {
      video?.pause();
      return;
    }

    const setPlaybackSpeed = () => {
      video.playbackRate = 0.3;
      void video.play().catch(() => undefined);
    };

    video.addEventListener("loadedmetadata", setPlaybackSpeed);
    setPlaybackSpeed();

    return () => video.removeEventListener("loadedmetadata", setPlaybackSpeed);
  }, [reduceMotion]);

  return (
    <main>
      <section className="hero">
        {!reduceMotion ? (
          <video
            ref={heroVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-alffredo.png"
            aria-hidden="true"
          >
            <source src="/videos/hero-alffredo-sal.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            src="/images/hero-alffredo.png"
            alt="Cortes selecionados apresentados sobre bancada escura"
            fetchPriority="high"
          />
        )}
        <div className="hero-overlay" />
        <motion.div
          className="shell hero-content"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 0.75, 0.25, 1] }}
        >
          <p className="eyebrow eyebrow--light">Desde os anos 1960 • Porto Alegre</p>
          <h1>Tradição no corte.<br />Qualidade na mesa.</h1>
          <p>
            Escolha seus cortes com procedência e receba com todo o cuidado da
            entrega refrigerada ALFFREDO.
          </p>
          <div className="hero-actions">
            <Link className="button button--wine" href="/produtos">
              Explorar cortes <ArrowRight size={18} />
            </Link>
            <Link className="button button--outline-light" href="/produtos?intent=whatsapp">
              Montar pedido
            </Link>
          </div>
          <span className="hero-note">
            <Truck size={17} /> Delivery com veículos frigorificados.
          </span>
        </motion.div>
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

      <section className="section story">
        <div className="shell story-grid">
          <div className="story-image">
            <img
              src="/images/historia-alffredo.avif"
              alt="Seleção de carnes da ALFFREDO em Porto Alegre"
              loading="lazy"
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
        <DistributionBackgroundVideo reduceMotion={Boolean(reduceMotion)} />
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

      <LocationSection />
    </main>
  );
}


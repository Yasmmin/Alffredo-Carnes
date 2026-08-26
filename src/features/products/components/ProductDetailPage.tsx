import { useState } from "react";
import { ChevronRight, ShoppingBag, Snowflake } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { money } from "@/shared/utils/formatters";
import { whatsapp } from "@/shared/utils/whatsapp";
import { CONTACT_INFO } from "@/shared/constants/navigation";
import { SectionTitle } from "@/shared/components/SectionTitle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { categoryNames } from "@/features/catalog/data/categories";
import { products } from "../data/products";
import { Product } from "../types/product";
import { ProductPhoto } from "./ProductPhoto";
import { Quantity } from "./Quantity";
import { ProductGrid } from "./ProductGrid";

interface ProductDetailPageProps {
  slug: string;
  onAdd: (product: Product, weight?: number, quantity?: number) => void;
}

export function ProductDetailPage({ slug, onAdd }: ProductDetailPageProps) {
  const product = products.find((item) => item.slug === slug) ?? products[0];
  const [weight, setWeight] = useState(product.weight);
  const [quantity, setQuantity] = useState(1);

  return (
    <main className="page-main">
      <div className="shell">
        <nav className="breadcrumb" aria-label="Trilha de navegação">
          <Link href="/">Início</Link>
          <ChevronRight size={14} />
          <Link href={`/categoria/${product.category}`}>
            {categoryNames[product.category] ?? product.category}
          </Link>
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </nav>

        <div className="product-detail">
          <div className="product-gallery">
            <ProductPhoto product={product} large />
            <div className="gallery-thumbs">
              {["Frente", "Detalhe", "Preparo"].map((label, index) => (
                <button
                  key={label}
                  className={index === 0 ? "active" : ""}
                  aria-label={`Ver foto: ${label}`}
                >
                  <img src="/images/cortes-alffredo.png" alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="product-info">
            <p className="eyebrow">{categoryNames[product.category] ?? product.category}</p>
            <h1>{product.name}</h1>
            <span className="detail-badge">Mais vendido</span>
            <p className="detail-price">
              {money(product.priceKg)} <small>por kg</small>
            </p>
            <p className="detail-estimate">
              Valor estimado nesta seleção:{" "}
              <strong>{money(product.priceKg * weight * quantity)}</strong>
            </p>

            <div className="detail-option">
              <span>Escolha o peso aproximado</span>
              <RadioGroup
                value={String(weight)}
                onValueChange={(value) => setWeight(Number(value))}
                className="weight-options"
              >
                {product.weights.map((option) => (
                  <label
                    key={option}
                    className={weight === option ? "selected" : ""}
                  >
                    <RadioGroupItem value={String(option)} />
                    <span>{option.toLocaleString("pt-BR")} kg</span>
                  </label>
                ))}
              </RadioGroup>
            </div>

            <div className="detail-option">
              <span>Quantidade</span>
              <Quantity value={quantity} onChange={setQuantity} />
            </div>

            <div className="detail-actions">
              <button
                className="button button--wine"
                onClick={() => onAdd(product, weight, quantity)}
              >
                <ShoppingBag size={18} /> Adicionar ao carrinho
              </button>
              <a
                className="button button--outline-dark"
                href={whatsapp(
                  CONTACT_INFO.whatsappOrdersRaw,
                  `Olá! Gostaria de pedir ${quantity}x ${product.name}, aproximadamente ${weight.toLocaleString("pt-BR")} kg cada.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                Pedir pelo WhatsApp
              </a>
            </div>

            <p className="refrigerated-note">
              <Snowflake size={17} /> Entrega refrigerada em Porto Alegre e região.
            </p>

            <Accordion type="single" collapsible className="product-accordion">
              <AccordionItem value="conservacao">
                <AccordionTrigger>Conservação</AccordionTrigger>
                <AccordionContent>
                  Manter refrigerado entre 0 °C e 4 °C. Após aberto, consumir em até 48 horas.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="origem">
                <AccordionTrigger>Origem e procedência</AccordionTrigger>
                <AccordionContent>
                  Produto selecionado e beneficiado sob responsabilidade técnica. A informação específica de origem será vinculada ao lote na integração futura.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="preparo">
                <AccordionTrigger>Sugestão de preparo</AccordionTrigger>
                <AccordionContent>
                  Retire da refrigeração alguns minutos antes do preparo, tempere com simplicidade e respeite o ponto de preferência.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        <section className="related">
          <SectionTitle title="Você também pode gostar" />
          <ProductGrid
            items={products.filter((item) => item.id !== product.id).slice(0, 4)}
            onAdd={onAdd}
          />
        </section>
      </div>
    </main>
  );
}


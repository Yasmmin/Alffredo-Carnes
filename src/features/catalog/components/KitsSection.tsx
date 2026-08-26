import { ArrowRight, Plus, Users } from "lucide-react";
import { Link } from "@/app/routes/Link";
import { SectionTitle } from "@/shared/components/SectionTitle";
import { money } from "@/shared/utils/formatters";
import { kitsData } from "../data/categories";

export function KitsSection() {
  return (
    <section className="section section--charcoal">
      <div className="shell">
        <SectionTitle
          eyebrow="Planeje sem complicação"
          title="Seu churrasco na medida certa"
          action={
            <Link className="text-link text-link--light" href="/categoria/kits">
              Ver todos os kits <ArrowRight size={16} />
            </Link>
          }
        />
        <div className="kits-grid">
          {kitsData.map(([title, included, weight, price], index) => (
            <article className="kit-card" key={String(title)}>
              <p className="kit-number">0{index + 1}</p>
              <Users aria-hidden="true" />
              <h3>{title}</h3>
              <p>{included}</p>
              <dl>
                <div>
                  <dt>Peso aproximado</dt>
                  <dd>{weight}</dd>
                </div>
                <div>
                  <dt>Preço</dt>
                  <dd>{money(Number(price))}</dd>
                </div>
              </dl>
              <Link
                className="button button--gold-outline"
                href="/produto/kit-churrasco-5-pessoas"
              >
                Ver kit
              </Link>
            </article>
          ))}
          <article className="kit-card kit-card--custom">
            <Plus aria-hidden="true" />
            <h3>Monte seu próprio kit</h3>
            <p>Combine seus cortes preferidos e defina a quantidade ideal.</p>
            <Link className="button button--cream" href="/produtos">
              Começar seleção
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}


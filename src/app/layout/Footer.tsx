import { Link } from "@/app/routes/Link";
import { Logo } from "@/shared/components/Logo";
import { CONTACT_INFO, categoryLinks } from "@/shared/constants/navigation";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            Carnes selecionadas, procedência e cuidado para a sua mesa ou
            estabelecimento.
          </p>
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            @alffredocarnes
          </a>
        </div>

        <div>
          <h2>Categorias</h2>
          {categoryLinks.map(([slug, label]) => (
            <Link href={`/categoria/${slug}`} key={slug}>
              {label}
            </Link>
          ))}
          <Link href="/ofertas">Ofertas</Link>
        </div>

        <div>
          <h2>Institucional</h2>
          <Link href="/sobre">Sobre a ALFFREDO</Link>
          <Link href="/para-estabelecimentos">Para estabelecimentos</Link>
          <Link href="/atendimento">Atendimento</Link>
          <a href="#">Política de privacidade</a>
          <a href="#">Termos de uso</a>
        </div>

        <div>
          <h2>Atendimento</h2>
          <p>
            <strong>Loja</strong>
            <br />
            {CONTACT_INFO.storeAddress}
            <br />
            Seg. a sáb.: 9h às 20h
            <br />
            Dom.: 9h às 13h
          </p>
          <p>
            <strong>Distribuidora</strong>
            <br />
            {CONTACT_INFO.distributionAddress}
            <br />
            Seg. a sex.: 7h às 12h
            <br />e 14h às 17h
          </p>
        </div>
      </div>

      <div className="shell footer-bottom">
        <span>© 2026 ALFFREDO Carnes.</span>
        <span>Conteúdo e preços demonstrativos.</span>
      </div>
    </footer>
  );
}


"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Beef,
  Building2,
  Check,
  ChevronRight,
  Clock3,
  Heart,
  Home,
  MapPin,
  Menu,
  Minus,
  PackageCheck,
  Percent,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Snowflake,
  Store,
  Trash2,
  Truck,
  Users,
  X,
} from "lucide-react";
import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { categoryNames, money, Product, products } from "./data";

type CartItem = { productId: string; quantity: number; weight: number };

const categoryLinks = [
  ["bovinos", "Bovinos"],
  ["suinos", "Suínos"],
  ["aves", "Aves"],
  ["churrasco", "Churrasco"],
  ["kits", "Kits"],
  ["acompanhamentos", "Acompanhamentos"],
] as const;

const navLinks = [
  ...categoryLinks.slice(0, 5).map(([slug, label]) => [`/categoria/${slug}`, label] as const),
  ["/ofertas", "Ofertas"] as const,
  ["/para-estabelecimentos", "Para estabelecimentos"] as const,
  ["/sobre", "Sobre"] as const,
];

const whatsapp = (phone: string, message: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={`brand-logo ${compact ? "brand-logo--compact" : ""}`} aria-label="ALFFREDO Carnes — início">
      <span>ALFFREDO</span>
      <small>CARNES</small>
    </Link>
  );
}

function SearchForm({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    router.push(`/produtos${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  };
  return (
    <form className={`search-form ${compact ? "search-form--compact" : ""}`} onSubmit={submit} role="search">
      <label className="sr-only" htmlFor={compact ? "mobile-search" : "desktop-search"}>Buscar produtos</label>
      <Search size={19} aria-hidden="true" />
      <input
        id={compact ? "mobile-search" : "desktop-search"}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Busque por corte, kit ou categoria"
      />
      <button type="submit" aria-label="Buscar">Buscar</button>
    </form>
  );
}

function MobileMenu({ cartCount }: { cartCount: number }) {
  return (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        <button className="icon-button" aria-label="Abrir menu"><Menu size={22} /></button>
      </DrawerTrigger>
      <DrawerContent className="mobile-menu-drawer">
        <DrawerHeader className="mobile-menu-head">
          <Logo />
          <DrawerClose asChild><button className="icon-button" aria-label="Fechar menu"><X size={20} /></button></DrawerClose>
        </DrawerHeader>
        <DrawerDescription className="sr-only">Navegação principal da ALFFREDO Carnes.</DrawerDescription>
        <nav className="mobile-menu-links" aria-label="Menu mobile">
          <DrawerClose asChild><Link href="/produtos">Todos os produtos</Link></DrawerClose>
          {navLinks.map(([href, label]) => <DrawerClose asChild key={href}><Link href={href}>{label}<ChevronRight size={16} /></Link></DrawerClose>)}
        </nav>
        <DrawerFooter>
          <a className="button button--wine" href={whatsapp("5551989514608", "Olá! Gostaria de falar com a distribuição da ALFFREDO.")} target="_blank" rel="noreferrer">Falar com a distribuição</a>
          <Link className="menu-cart-link" href="/carrinho"><ShoppingBag size={18} /> Carrinho <strong>{cartCount}</strong></Link>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function Header({ cartCount }: { cartCount: number }) {
  return (
    <>
      <div className="benefit-bar">
        <div className="shell"><span><Snowflake size={14} /> Entrega refrigerada em Porto Alegre e região.</span><Link href="/para-estabelecimentos">Conheça nossa distribuição para estabelecimentos</Link></div>
      </div>
      <header className="site-header">
        <div className="shell desktop-header">
          <Logo />
          <SearchForm />
          <div className="header-actions">
            <a href="https://maps.google.com/?q=Rua+Ramiro+Barcelos+485+Porto+Alegre" target="_blank" rel="noreferrer"><MapPin size={18} /><span>Localização</span></a>
            <a href={whatsapp("5551991835544", "Olá! Gostaria de atendimento da ALFFREDO.")} target="_blank" rel="noreferrer"><Phone size={18} /><span>Atendimento</span></a>
            <Link href="/carrinho" className="cart-link"><ShoppingBag size={20} /><span>Carrinho</span><strong>{cartCount}</strong></Link>
          </div>
        </div>
        <div className="shell mobile-header">
          <div className="mobile-header-row"><MobileMenu cartCount={cartCount} /><Logo compact /><Link className="icon-button cart-icon" href="/carrinho" aria-label={`Carrinho com ${cartCount} itens`}><ShoppingBag size={21} /><strong>{cartCount}</strong></Link></div>
          <SearchForm compact />
        </div>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <div className="shell">{navLinks.map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}</div>
        </nav>
      </header>
    </>
  );
}

function SectionTitle({ eyebrow, title, action }: { eyebrow?: string; title: string; action?: ReactNode }) {
  return <div className="section-title"> <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>{action}</div>;
}

function Quantity({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return <div className="quantity" aria-label="Quantidade"><button type="button" onClick={() => onChange(Math.max(1, value - 1))} aria-label="Diminuir quantidade"><Minus size={15} /></button><span>{value}</span><button type="button" onClick={() => onChange(value + 1)} aria-label="Aumentar quantidade"><Plus size={15} /></button></div>;
}

function ProductPhoto({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <div className={`product-photo ${large ? "product-photo--large" : ""}`}>
      <img src="/images/cortes-alffredo.png" alt={`Apresentação do produto ${product.name}`} style={{ objectPosition: product.imagePosition }} />
      {product.badge && <span className="product-badge">{product.badge}</span>}
    </div>
  );
}

function ProductCard({ product, onAdd }: { product: Product; onAdd: (product: Product, weight?: number, quantity?: number) => void }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <article className="product-card">
      <Link href={`/produto/${product.slug}`}><ProductPhoto product={product} /></Link>
      <button className="favorite" type="button" aria-label={`Favoritar ${product.name}`} onClick={() => toast("Favoritos estarão disponíveis em uma próxima etapa.")}><Heart size={19} /></button>
      <div className="product-card__body">
        <p className="product-category">{categoryNames[product.category]}</p>
        <Link href={`/produto/${product.slug}`}><h3>{product.name}</h3></Link>
        <p className="weight-note">Peso aproximado: {product.weight.toLocaleString("pt-BR")} kg</p>
        <div className="price-row"><div>{product.oldPriceKg && <del>{money(product.oldPriceKg)}/kg</del>}<strong>{money(product.priceKg)}<small>/kg</small></strong><span>Estimado: {money(product.priceKg * product.weight)}</span></div></div>
        <div className="card-actions"><Quantity value={quantity} onChange={setQuantity} /><button className="button button--wine" type="button" onClick={() => onAdd(product, product.weight, quantity)}>Adicionar</button></div>
      </div>
    </article>
  );
}

function ProductGrid({ items, onAdd, loading = false }: { items: Product[]; onAdd: (product: Product, weight?: number, quantity?: number) => void; loading?: boolean }) {
  if (loading) return <div className="product-grid">{Array.from({ length: 4 }).map((_, index) => <div className="product-skeleton" key={index}><Skeleton className="skeleton-image" /><Skeleton className="skeleton-line" /><Skeleton className="skeleton-line skeleton-line--short" /></div>)}</div>;
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div>;
}

function HomePage({ onAdd }: { onAdd: (product: Product, weight?: number, quantity?: number) => void }) {
  const categories = [
    ["bovinos", "Bovinos", "Cortes clássicos e nobres"], ["suinos", "Suínos", "Versatilidade para todo dia"], ["aves", "Aves", "Leves e práticas"], ["churrasco", "Churrasco", "Seleção para a brasa"], ["kits", "Kits", "Tudo na medida"], ["acompanhamentos", "Acompanhamentos", "Para completar a mesa"], ["ofertas", "Ofertas", "Escolhas especiais da semana"],
  ];
  const kits = [
    ["Kit para 5 pessoas", "Picanha, vazio, linguiça e pão de alho", "3 kg", 219.9],
    ["Kit para 10 pessoas", "Picanha, costela, frango, linguiça e acompanhamentos", "6 kg", 399.9],
    ["Kit para 15 pessoas", "Seleção bovina, suína, aves e acompanhamentos", "9 kg", 579.9],
  ];
  return (
    <main>
      <section className="hero">
        <img src="/images/hero-alffredo.png" alt="Cortes selecionados apresentados sobre bancada escura" />
        <div className="hero-overlay" />
        <div className="shell hero-content"><p className="eyebrow eyebrow--light">Desde os anos 1960 • Porto Alegre</p><h1>Mais de 60 anos de tradição em cada corte.</h1><p>Carnes selecionadas, procedência e cuidado para a sua mesa ou estabelecimento.</p><div className="hero-actions"><Link className="button button--wine" href="/produtos">Comprar agora <ArrowRight size={18} /></Link><a className="button button--outline-light" href={whatsapp("5551991835544", "Olá! Gostaria de fazer um pedido na ALFFREDO.")} target="_blank" rel="noreferrer">Pedir pelo WhatsApp</a></div><span className="hero-note"><Truck size={17} /> Delivery com veículos frigorificados.</span></div>
      </section>

      <section className="section categories-section"><div className="shell"><SectionTitle eyebrow="Escolha por categoria" title="Encontre o corte ideal" action={<Link className="text-link" href="/produtos">Ver todos <ArrowRight size={16} /></Link>} /><div className="category-rail">{categories.map(([slug, label, note], index) => <Link href={slug === "ofertas" ? "/ofertas" : `/categoria/${slug}`} className="category-card" key={slug}><span>{String(index + 1).padStart(2, "0")}</span><Beef aria-hidden="true" /><h3>{label}</h3><p>{note}</p><ChevronRight aria-hidden="true" /></Link>)}</div></div></section>

      <section className="section section--cream"><div className="shell"><SectionTitle eyebrow="Preço especial, qualidade de sempre" title="Ofertas da semana" action={<Link className="text-link" href="/ofertas">Ver ofertas <ArrowRight size={16} /></Link>} /><p className="demo-note">Produtos e valores demonstrativos para esta primeira versão.</p><ProductGrid items={products.filter((product) => product.featured).slice(0, 8)} onAdd={onAdd} /></div></section>

      <section className="section"><div className="shell"><SectionTitle eyebrow="Para cada ocasião" title="Escolha pelo momento" /><div className="moment-grid">{[
        ["Churrasco com os amigos", "Uma seleção certeira para acender a brasa.", "/categoria/churrasco", "moment--one"],
        ["Refeições do dia a dia", "Praticidade, sabor e variedade para a semana.", "/produtos", "moment--two"],
        ["Almoço em família", "Cortes especiais para reunir quem importa.", "/produtos", "moment--three"],
        ["Presentes e ocasiões especiais", "Escolhas que transformam a mesa.", "/categoria/kits", "moment--four"],
      ].map(([title, text, href, cls]) => <Link href={href} className={`moment-card ${cls}`} key={title}><div><p>{text}</p><h3>{title}</h3><span>Explorar seleção <ArrowRight size={16} /></span></div></Link>)}</div></div></section>

      <section className="section section--charcoal"><div className="shell"><SectionTitle eyebrow="Planeje sem complicação" title="Seu churrasco na medida certa" action={<Link className="text-link text-link--light" href="/categoria/kits">Ver todos os kits <ArrowRight size={16} /></Link>} /><div className="kits-grid">{kits.map(([title, included, weight, price], index) => <article className="kit-card" key={String(title)}><p className="kit-number">0{index + 1}</p><Users aria-hidden="true" /><h3>{title}</h3><p>{included}</p><dl><div><dt>Peso aproximado</dt><dd>{weight}</dd></div><div><dt>Preço</dt><dd>{money(Number(price))}</dd></div></dl><Link className="button button--gold-outline" href="/produto/kit-churrasco-5-pessoas">Ver kit</Link></article>)}<article className="kit-card kit-card--custom"><Plus aria-hidden="true" /><h3>Monte seu próprio kit</h3><p>Combine seus cortes preferidos e defina a quantidade ideal.</p><Link className="button button--cream" href="/produtos">Começar seleção</Link></article></div></div></section>

      <section className="benefits"><div className="shell">{[[Clock3, "Mais de 60 anos", "de experiência"], [Beef, "Cortes", "selecionados"], [Snowflake, "Entrega", "refrigerada"], [ShieldCheck, "Responsabilidade", "técnica"], [Users, "Atendimento", "especializado"]].map(([Icon, top, bottom]) => { const I = Icon as typeof Clock3; return <div key={String(top)}><I /><p><strong>{top as string}</strong><span>{bottom as string}</span></p></div>; })}</div></section>

      <section className="section story"><div className="shell story-grid"><div className="story-image"><img src="/images/cortes-alffredo.png" alt="Seleção de carnes da ALFFREDO" /><span>Porto Alegre<br />Rio Grande do Sul</span></div><div><p className="eyebrow">Nossa história</p><h2>Tradição que acompanha Porto Alegre.</h2><p>Há mais de 60 anos, a ALFFREDO atua no corte, beneficiamento e distribuição de carnes bovinas, suínas e de aves. Da loja física ao atendimento de restaurantes e cozinhas profissionais, cada produto é preparado com cuidado, procedência e respeito aos padrões sanitários.</p><div className="button-row"><Link className="button button--dark" href="/sobre">Conheça nossa história</Link><a className="button button--outline-dark" href="https://maps.google.com/?q=Rua+Ramiro+Barcelos+485+Porto+Alegre" target="_blank" rel="noreferrer">Visite nossa loja</a></div></div></div></section>

      <section className="b2b-teaser"><img src="/images/distribuicao-alffredo.png" alt="Operação de distribuição refrigerada" /><div className="b2b-teaser__overlay" /><div className="shell"><div><p className="eyebrow eyebrow--light">Distribuição especializada</p><h2>Qualidade ALFFREDO no seu estabelecimento.</h2><p>Conte com fornecimento especializado, atendimento comercial e entregas em veículos frigorificados para restaurantes, bares, pubs, churrascarias, lancherias e cozinhas profissionais.</p><Link className="button button--gold" href="/para-estabelecimentos">Falar com a distribuição <ArrowRight size={17} /></Link></div></div></section>

      <section className="section instagram"><div className="shell"><SectionTitle eyebrow="@alffredocarnes" title="Acompanhe a ALFFREDO" action={<a className="text-link" href="https://www.instagram.com/alffredocarnes/" target="_blank" rel="noreferrer">Seguir no Instagram <ArrowRight size={16} /></a>} /><div className="instagram-grid">{["Cortes selecionados", "Churrasco", "Produtos", "Ofertas", "Bastidores da loja", "Sugestões de preparo"].map((label, index) => <a href="https://www.instagram.com/alffredocarnes/" target="_blank" rel="noreferrer" key={label}><img src={["/images/hero-alffredo.png", "/images/cortes-alffredo.png", "/images/distribuicao-alffredo.png"][index % 3]} alt={label} /><span>{label}</span></a>)}</div></div></section>

      <LocationSection />
    </main>
  );
}

function LocationSection() {
  return <section className="section location-section"><div className="shell"><SectionTitle eyebrow="Estamos no bairro Floresta" title="Loja, distribuição e atendimento" /><div className="location-grid"><article><Store /><p className="eyebrow">Loja</p><h3>Rua Ramiro Barcelos, 485</h3><p>Bairro Floresta — Porto Alegre/RS</p><p><strong>Segunda a sábado:</strong> 9h às 20h<br /><strong>Domingo:</strong> 9h às 13h</p><a className="button button--wine" href="https://maps.google.com/?q=Rua+Ramiro+Barcelos+485+Porto+Alegre" target="_blank" rel="noreferrer">Abrir no mapa</a></article><article><Truck /><p className="eyebrow">Distribuidora</p><h3>Rua Ramiro Barcelos, 479</h3><p>Bairro Floresta — Porto Alegre/RS</p><p><strong>Segunda a sexta:</strong> 7h às 12h<br />e 14h às 17h</p><a className="button button--dark" href={whatsapp("5551989514608", "Olá! Gostaria de falar com a distribuição da ALFFREDO.")} target="_blank" rel="noreferrer">Chamar no WhatsApp</a></article><aside><Phone /><h3>Precisa de ajuda?</h3><p>Nossa equipe ajuda você a escolher cortes e quantidades.</p><a href="tel:+555132243201">(51) 3224-3201</a><a href={whatsapp("5551991835544", "Olá! Gostaria de ajuda para escolher meu pedido.")} target="_blank" rel="noreferrer">(51) 99183-5544</a></aside></div></div></section>;
}

type CatalogFilters = { category: string; occasion: string; type: string; price: string; availability: string };
const emptyFilters: CatalogFilters = { category: "todos", occasion: "todas", type: "todos", price: "todos", availability: "disponiveis" };

function FilterFields({ filters, setFilters }: { filters: CatalogFilters; setFilters: (filters: CatalogFilters) => void }) {
  const set = (field: keyof CatalogFilters, value: string) => setFilters({ ...filters, [field]: value });
  const Field = ({ label, field, children }: { label: string; field: keyof CatalogFilters; children: ReactNode }) => <label className="filter-field"><span>{label}</span><Select value={filters[field]} onValueChange={(value) => value && set(field, value)}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{children}</SelectContent></Select></label>;
  return <div className="filters-stack">
    <Field label="Categoria" field="category"><SelectItem value="todos">Todas</SelectItem>{Object.entries(categoryNames).map(([value, label]) => <SelectItem value={value} key={value}>{label}</SelectItem>)}</Field>
    <Field label="Ocasião" field="occasion"><SelectItem value="todas">Todas</SelectItem><SelectItem value="Churrasco">Churrasco</SelectItem><SelectItem value="Dia a dia">Dia a dia</SelectItem><SelectItem value="Almoço em família">Almoço em família</SelectItem><SelectItem value="Ocasião especial">Ocasião especial</SelectItem></Field>
    <Field label="Tipo de corte" field="type"><SelectItem value="todos">Todos</SelectItem><SelectItem value="Corte nobre">Cortes nobres</SelectItem><SelectItem value="Corte para assar">Para assar</SelectItem><SelectItem value="Temperado">Temperados</SelectItem><SelectItem value="Kit">Kits</SelectItem></Field>
    <Field label="Faixa de preço" field="price"><SelectItem value="todos">Todos os preços</SelectItem><SelectItem value="ate40">Até R$ 40/kg</SelectItem><SelectItem value="40a80">R$ 40 a R$ 80/kg</SelectItem><SelectItem value="acima80">Acima de R$ 80/kg</SelectItem></Field>
    <Field label="Disponibilidade" field="availability"><SelectItem value="todos">Todos</SelectItem><SelectItem value="disponiveis">Disponíveis</SelectItem></Field>
  </div>;
}

function CatalogPage({ pathname, onAdd }: { pathname: string; onAdd: (product: Product, weight?: number, quantity?: number) => void }) {
  const initialCategory = pathname.startsWith("/categoria/") ? pathname.split("/")[2] : "todos";
  const [filters, setFilters] = useState<CatalogFilters>({ ...emptyFilters, category: initialCategory });
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("destaques");
  const [loading, setLoading] = useState(true);
  const offersOnly = pathname === "/ofertas";
  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get("q") ?? "");
    setFilters((current) => ({ ...current, category: pathname.startsWith("/categoria/") ? pathname.split("/")[2] : "todos" }));
  }, [pathname]);
  useEffect(() => { setLoading(true); const timer = window.setTimeout(() => setLoading(false), 280); return () => window.clearTimeout(timer); }, [filters, query, sort]);
  const filtered = useMemo(() => {
    const search = query.toLocaleLowerCase("pt-BR");
    const result = products.filter((product) => {
      if (offersOnly && !product.oldPriceKg) return false;
      if (filters.category !== "todos" && product.category !== filters.category) return false;
      if (filters.occasion !== "todas" && product.occasion !== filters.occasion) return false;
      if (filters.type !== "todos" && product.type !== filters.type) return false;
      if (filters.availability === "disponiveis" && !product.available) return false;
      if (filters.price === "ate40" && product.priceKg > 40) return false;
      if (filters.price === "40a80" && (product.priceKg < 40 || product.priceKg > 80)) return false;
      if (filters.price === "acima80" && product.priceKg <= 80) return false;
      return !search || `${product.name} ${categoryNames[product.category]} ${product.type}`.toLocaleLowerCase("pt-BR").includes(search);
    });
    return [...result].sort((a, b) => sort === "menor" ? a.priceKg - b.priceKg : sort === "maior" ? b.priceKg - a.priceKg : Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [filters, query, sort, offersOnly]);
  const title = offersOnly ? "Ofertas da semana" : initialCategory !== "todos" ? categoryNames[initialCategory] : query ? `Resultados para “${query}”` : "Todos os produtos";
  const reset = () => { setFilters({ ...emptyFilters, category: initialCategory }); setQuery(""); };
  return <main className="page-main"><div className="shell"><nav className="breadcrumb" aria-label="Trilha de navegação"><Link href="/">Início</Link><ChevronRight size={14} /><span>{title}</span></nav><div className="catalog-heading"><div><p className="eyebrow">Catálogo demonstrativo</p><h1>{title}</h1><p>Encontre cortes selecionados para o dia a dia, churrasco e ocasiões especiais.</p></div><div className="catalog-sort"><span>{filtered.length} produtos encontrados</span><Select value={sort} onValueChange={(value) => value && setSort(value)}><SelectTrigger aria-label="Ordenar produtos"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="destaques">Destaques</SelectItem><SelectItem value="menor">Menor preço</SelectItem><SelectItem value="maior">Maior preço</SelectItem></SelectContent></Select></div></div>
    <div className="catalog-layout"><aside className="desktop-filters"><div className="filters-title"><h2>Filtros</h2><button onClick={reset}>Limpar</button></div><FilterFields filters={filters} setFilters={setFilters} /></aside><div className="catalog-results"><div className="mobile-filter-row"><Drawer><DrawerTrigger asChild><button className="button button--outline-dark"><SlidersHorizontal size={17} /> Filtros</button></DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>Filtrar produtos</DrawerTitle><DrawerDescription>Refine a seleção por categoria, ocasião, corte e preço.</DrawerDescription></DrawerHeader><div className="drawer-filters"><FilterFields filters={filters} setFilters={setFilters} /></div><DrawerFooter><DrawerClose asChild><button className="button button--wine">Ver {filtered.length} produtos</button></DrawerClose><button className="button button--outline-dark" onClick={reset}>Limpar filtros</button></DrawerFooter></DrawerContent></Drawer><span>{filtered.length} produtos</span></div>{!loading && filtered.length === 0 ? <div className="empty-state"><Search size={32} /><h2>Nenhum produto encontrado</h2><p>Tente alterar os filtros ou buscar por outro nome.</p><button className="button button--wine" onClick={reset}>Limpar filtros</button></div> : <ProductGrid items={filtered} onAdd={onAdd} loading={loading} />}</div></div></div></main>;
}

function ProductPage({ slug, onAdd }: { slug: string; onAdd: (product: Product, weight?: number, quantity?: number) => void }) {
  const product = products.find((item) => item.slug === slug) ?? products[0];
  const [weight, setWeight] = useState(product.weight);
  const [quantity, setQuantity] = useState(1);
  return <main className="page-main"><div className="shell"><nav className="breadcrumb"><Link href="/">Início</Link><ChevronRight size={14} /><Link href={`/categoria/${product.category}`}>{categoryNames[product.category]}</Link><ChevronRight size={14} /><span>{product.name}</span></nav><div className="product-detail"><div className="product-gallery"><ProductPhoto product={product} large /><div className="gallery-thumbs">{["Frente", "Detalhe", "Preparo"].map((label, index) => <button key={label} className={index === 0 ? "active" : ""} aria-label={`Ver foto: ${label}`}><img src="/images/cortes-alffredo.png" alt="" /></button>)}</div></div><div className="product-info"><p className="eyebrow">{categoryNames[product.category]}</p><h1>{product.name}</h1><span className="detail-badge">Mais vendido</span><p className="detail-price">{money(product.priceKg)} <small>por kg</small></p><p className="detail-estimate">Valor estimado nesta seleção: <strong>{money(product.priceKg * weight * quantity)}</strong></p><div className="detail-option"><span>Escolha o peso aproximado</span><RadioGroup value={String(weight)} onValueChange={(value) => setWeight(Number(value))} className="weight-options">{product.weights.map((option) => <label key={option} className={weight === option ? "selected" : ""}><RadioGroupItem value={String(option)} /><span>{option.toLocaleString("pt-BR")} kg</span></label>)}</RadioGroup></div><div className="detail-option"><span>Quantidade</span><Quantity value={quantity} onChange={setQuantity} /></div><div className="detail-actions"><button className="button button--wine" onClick={() => onAdd(product, weight, quantity)}><ShoppingBag size={18} /> Adicionar ao carrinho</button><a className="button button--outline-dark" href={whatsapp("5551991835544", `Olá! Gostaria de pedir ${quantity}x ${product.name}, aproximadamente ${weight.toLocaleString("pt-BR")} kg cada.`)} target="_blank" rel="noreferrer">Pedir pelo WhatsApp</a></div><p className="refrigerated-note"><Snowflake size={17} /> Entrega refrigerada em Porto Alegre e região.</p><Accordion type="single" collapsible className="product-accordion"><AccordionItem value="conservacao"><AccordionTrigger>Conservação</AccordionTrigger><AccordionContent>Manter refrigerado entre 0 °C e 4 °C. Após aberto, consumir em até 48 horas.</AccordionContent></AccordionItem><AccordionItem value="origem"><AccordionTrigger>Origem e procedência</AccordionTrigger><AccordionContent>Produto selecionado e beneficiado sob responsabilidade técnica. A informação específica de origem será vinculada ao lote na integração futura.</AccordionContent></AccordionItem><AccordionItem value="preparo"><AccordionTrigger>Sugestão de preparo</AccordionTrigger><AccordionContent>Retire da refrigeração alguns minutos antes do preparo, tempere com simplicidade e respeite o ponto de preferência.</AccordionContent></AccordionItem></Accordion></div></div><section className="related"><SectionTitle title="Você também pode gostar" /><ProductGrid items={products.filter((item) => item.id !== product.id).slice(0, 4)} onAdd={onAdd} /></section></div></main>;
}

function CartPage({ cart, setCart }: { cart: CartItem[]; setCart: (cart: CartItem[]) => void }) {
  const [fulfilment, setFulfilment] = useState("entrega");
  const [cep, setCep] = useState("");
  const detailed = cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId)! })).filter((item) => item.product);
  const subtotal = detailed.reduce((sum, item) => sum + item.product.priceKg * item.weight * item.quantity, 0);
  const update = (index: number, quantity: number) => setCart(cart.map((item, itemIndex) => itemIndex === index ? { ...item, quantity } : item));
  const remove = (index: number) => setCart(cart.filter((_, itemIndex) => itemIndex !== index));
  const finish = () => {
    if (!detailed.length) return;
    const lines = detailed.map((item) => `• ${item.quantity}x ${item.product.name} — ${item.weight.toLocaleString("pt-BR")} kg cada`);
    window.open(whatsapp("5551991835544", `Olá! Gostaria de finalizar este pedido na ALFFREDO:\n\n${lines.join("\n")}\n\nSubtotal estimado: ${money(subtotal)}\nOpção: ${fulfilment === "entrega" ? "Entrega" : "Retirada na loja"}.`), "_blank", "noopener,noreferrer");
  };
  return <main className="page-main"><div className="shell"><nav className="breadcrumb"><Link href="/">Início</Link><ChevronRight size={14} /><span>Carrinho</span></nav><div className="cart-heading"><div><p className="eyebrow">Seu pedido</p><h1>Carrinho</h1></div><Link className="text-link" href="/produtos">Continuar comprando <ArrowRight size={16} /></Link></div>{!detailed.length ? <div className="empty-state empty-state--cart"><ShoppingBag size={36} /><h2>Seu carrinho está vazio</h2><p>Explore nosso catálogo demonstrativo e escolha seus cortes.</p><Link className="button button--wine" href="/produtos">Ver produtos</Link></div> : <div className="cart-layout"><section className="cart-items" aria-label="Itens do carrinho">{detailed.map((item, index) => <article className="cart-item" key={`${item.productId}-${item.weight}`}><img src="/images/cortes-alffredo.png" alt={item.product.name} /><div className="cart-item__info"><p>{categoryNames[item.product.category]}</p><h2>{item.product.name}</h2><span>{item.weight.toLocaleString("pt-BR")} kg por unidade</span><strong>{money(item.product.priceKg * item.weight * item.quantity)}</strong></div><div className="cart-item__actions"><Quantity value={item.quantity} onChange={(quantity) => update(index, quantity)} /><button className="remove-button" onClick={() => remove(index)} aria-label={`Remover ${item.product.name}`}><Trash2 size={17} /> Remover</button></div></article>)}</section><aside className="order-summary"><h2>Resumo do pedido</h2><div className="fulfilment"><span>Como deseja receber?</span><RadioGroup value={fulfilment} onValueChange={(value) => setFulfilment(value)}><label><RadioGroupItem value="entrega" /><Truck size={18} /><span><strong>Entrega</strong><small>Frete calculado no atendimento</small></span></label><label><RadioGroupItem value="retirada" /><Store size={18} /><span><strong>Retirada na loja</strong><small>Ramiro Barcelos, 485</small></span></label></RadioGroup></div>{fulfilment === "entrega" && <label className="cep-field"><span>CEP para simulação</span><div><input value={cep} onChange={(event) => setCep(event.target.value.replace(/\D/g, "").slice(0, 8))} placeholder="00000-000" inputMode="numeric" /><button onClick={() => toast.info("O cálculo de frete será integrado na próxima etapa.")}>Calcular</button></div></label>}<label className="coupon"><span>Cupom</span><div><input placeholder="Digite o código" /><button onClick={() => toast.info("Cupons serão ativados na integração futura.")}>Aplicar</button></div></label><dl><div><dt>Subtotal estimado</dt><dd>{money(subtotal)}</dd></div><div><dt>Entrega</dt><dd>A calcular</dd></div><div className="total"><dt>Total estimado</dt><dd>{money(subtotal)}</dd></div></dl><p>O valor final pode variar conforme o peso real dos cortes.</p><button className="button button--wine checkout-button" onClick={finish}>Finalizar pelo WhatsApp <ArrowRight size={18} /></button></aside></div>}</div></main>;
}

function EstablishmentsPage() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return;
    setStatus("success");
    event.currentTarget.reset();
  };
  return <main><section className="inner-hero b2b-hero"><img src="/images/distribuicao-alffredo.png" alt="Distribuição refrigerada para estabelecimentos" /><div className="inner-hero__overlay" /><div className="shell"><p className="eyebrow eyebrow--light">ALFFREDO para empresas</p><h1>Fornecimento que acompanha o ritmo do seu negócio.</h1><p>Cortes, beneficiamento e distribuição para cozinhas profissionais, com atendimento comercial próximo e frota frigorificada.</p><a className="button button--gold" href={whatsapp("5551989514608", "Olá! Gostaria de informações sobre o fornecimento da ALFFREDO para meu estabelecimento.")} target="_blank" rel="noreferrer">Falar com a distribuição</a></div></section><section className="section"><div className="shell"><SectionTitle eyebrow="Estrutura e experiência" title="Parceiros de quem serve qualidade" /><div className="business-benefits">{[[Clock3, "Mais de 60 anos", "Experiência em corte, beneficiamento e distribuição."], [Building2, "Estrutura própria", "Aproximadamente 850 m² no bairro Floresta."], [Truck, "Frota frigorificada", "Distribuição refrigerada com veículos próprios."], [ShieldCheck, "Registro S.I.M. 039-E", "Responsabilidade técnica multidisciplinar."], [Beef, "Portfólio completo", "Carnes bovinas, suínas e aves para diferentes operações."], [Users, "Atendimento comercial", "Relacionamento próximo para demandas recorrentes."]].map(([Icon, title, text]) => { const I = Icon as typeof Clock3; return <article key={String(title)}><I /><h3>{title as string}</h3><p>{text as string}</p></article>; })}</div><div className="served"><p className="eyebrow">Quem atendemos</p>{["Restaurantes", "Churrascarias", "Bares e pubs", "Lancherias", "Refeitórios", "Cozinhas industriais"].map((name) => <span key={name}>{name}</span>)}</div></div></section><section className="section section--cream"><div className="shell interest-grid"><div><p className="eyebrow">Atendimento comercial</p><h2>Conte um pouco sobre o seu estabelecimento.</h2><p>Nesta primeira versão, o envio é uma simulação. Nossa equipe comercial também atende diretamente pelo WhatsApp.</p><a className="text-link" href={whatsapp("5551989514608", "Olá! Gostaria de conversar sobre fornecimento para meu estabelecimento.")} target="_blank" rel="noreferrer">WhatsApp da distribuição: (51) 98951-4608 <ArrowRight size={16} /></a></div><form className="interest-form" onSubmit={submit}><label><span>Nome</span><input name="nome" required placeholder="Seu nome" /></label><label><span>Estabelecimento</span><input name="empresa" required placeholder="Nome do estabelecimento" /></label><label><span>Telefone ou WhatsApp</span><input name="telefone" required placeholder="(51) 00000-0000" /></label><label><span>Tipo de operação</span><select name="tipo" required defaultValue=""><option value="" disabled>Selecione</option><option>Restaurante</option><option>Bar ou pub</option><option>Churrascaria</option><option>Lancheria</option><option>Cozinha industrial ou refeitório</option><option>Outro</option></select></label><label className="full"><span>O que você procura?</span><textarea name="mensagem" rows={4} placeholder="Conte sobre os produtos e a frequência de fornecimento." /></label><button className="button button--wine full" type="submit">Enviar interesse</button>{status === "success" && <p className="form-success full" role="status"><Check size={18} /> Interesse registrado nesta demonstração. Para atendimento imediato, fale pelo WhatsApp.</p>}</form></div></section></main>;
}

function AboutPage() {
  return <main><section className="inner-hero about-hero"><img src="/images/hero-alffredo.png" alt="Cortes selecionados que representam a história da ALFFREDO" /><div className="inner-hero__overlay" /><div className="shell"><p className="eyebrow eyebrow--light">Sobre a ALFFREDO</p><h1>Tradição, procedência e cuidado desde os anos 1960.</h1></div></section><section className="section"><div className="shell editorial-grid"><div><p className="eyebrow">Nossa história</p><h2>Uma casa de carnes que cresceu junto com Porto Alegre.</h2></div><div><p>Há mais de 60 anos, a ALFFREDO trabalha com o corte, beneficiamento e distribuição de carnes bovinas, suínas e de aves. A história da empresa está ligada ao bairro Floresta e a uma relação próxima com famílias, restaurantes e cozinhas profissionais.</p><p>A operação reúne loja e distribuidora em estrutura própria de aproximadamente 850 m². O trabalho segue padrões sanitários, com registro regular no S.I.M. sob o nº 039-E e responsabilidade técnica multidisciplinar envolvendo médico-veterinário, nutricionista e engenheiro de alimentos.</p></div></div><div className="about-cards"><article><Beef /><h3>Especialização em cortes</h3><p>Seleção, preparo e orientação para diferentes momentos e operações.</p></article><article><ShieldCheck /><h3>Compromisso sanitário</h3><p>Processos acompanhados por responsabilidade técnica multidisciplinar.</p></article><article><Truck /><h3>Frota refrigerada</h3><p>Delivery e distribuição com veículos frigorificados próprios.</p></article></div></section><section className="section section--charcoal"><div className="shell about-cta"><div><p className="eyebrow eyebrow--light">Duas frentes, o mesmo cuidado</p><h2>Da mesa de casa à cozinha profissional.</h2><p>A ALFFREDO atende o consumidor final na loja e no delivery, além de oferecer fornecimento regular para estabelecimentos.</p></div><div><Link className="button button--gold" href="/produtos">Comprar para casa</Link><Link className="button button--gold-outline" href="/para-estabelecimentos">Conhecer a distribuição</Link></div></div></section></main>;
}

function ContactPage() {
  return <main className="page-main"><div className="shell"><nav className="breadcrumb"><Link href="/">Início</Link><ChevronRight size={14} /><span>Contato</span></nav><div className="simple-page-heading"><p className="eyebrow">Fale com a ALFFREDO</p><h1>Como podemos ajudar?</h1><p>Escolha o canal de atendimento de acordo com o que você precisa.</p></div><div className="contact-cards"><article><ShoppingBag /><h2>Loja e delivery</h2><p>Pedidos, cortes, quantidades e entrega para o consumidor final.</p><a href={whatsapp("5551991835544", "Olá! Gostaria de atendimento da loja e delivery da ALFFREDO.")} target="_blank" rel="noreferrer">(51) 99183-5544 <ArrowRight size={16} /></a></article><article><Truck /><h2>Distribuição</h2><p>Atendimento comercial para restaurantes e cozinhas profissionais.</p><a href={whatsapp("5551989514608", "Olá! Gostaria de falar com a distribuição da ALFFREDO.")} target="_blank" rel="noreferrer">(51) 98951-4608 <ArrowRight size={16} /></a></article><article><Phone /><h2>Telefone</h2><p>Atendimento geral durante os horários de funcionamento.</p><a href="tel:+555132243201">(51) 3224-3201 <ArrowRight size={16} /></a></article></div></div><LocationSection /></main>;
}

function Footer() {
  return <footer className="site-footer"><div className="shell footer-grid"><div className="footer-brand"><Logo /><p>Carnes selecionadas, procedência e cuidado para a sua mesa ou estabelecimento.</p><a href="https://www.instagram.com/alffredocarnes/" target="_blank" rel="noreferrer">@alffredocarnes</a></div><div><h2>Categorias</h2>{categoryLinks.map(([slug, label]) => <Link href={`/categoria/${slug}`} key={slug}>{label}</Link>)}<Link href="/ofertas">Ofertas</Link></div><div><h2>Institucional</h2><Link href="/sobre">Sobre a ALFFREDO</Link><Link href="/para-estabelecimentos">Para estabelecimentos</Link><Link href="/contato">Contato</Link><a href="#">Política de privacidade</a><a href="#">Termos de uso</a></div><div><h2>Atendimento</h2><p><strong>Loja</strong><br />Rua Ramiro Barcelos, 485<br />Seg. a sáb.: 9h às 20h<br />Dom.: 9h às 13h</p><p><strong>Distribuidora</strong><br />Rua Ramiro Barcelos, 479<br />Seg. a sex.: 7h às 12h<br />e 14h às 17h</p></div></div><div className="shell footer-bottom"><span>© 2026 ALFFREDO Carnes.</span><span>Conteúdo e preços demonstrativos.</span></div></footer>;
}

function MobileBottomNav({ cartCount }: { cartCount: number }) {
  return <nav className="bottom-nav" aria-label="Navegação rápida"><Link href="/"><Home /><span>Início</span></Link><Link href="/produtos"><Beef /><span>Categorias</span></Link><Link href="/ofertas"><Percent /><span>Ofertas</span></Link><a href={whatsapp("5551991835544", "Olá! Gostaria de atendimento da ALFFREDO.")} target="_blank" rel="noreferrer"><PackageCheck /><span>Pedidos</span></a><Link href="/carrinho" className="bottom-cart"><ShoppingBag /><span>Carrinho</span>{cartCount > 0 && <strong>{cartCount}</strong>}</Link></nav>;
}

export default function SiteApp() {
  const pathname = usePathname();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try { const saved = localStorage.getItem("alffredo-cart"); if (saved) setCart(JSON.parse(saved)); } catch { /* Ignore malformed local demo data. */ }
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) localStorage.setItem("alffredo-cart", JSON.stringify(cart)); }, [cart, hydrated]);
  useEffect(() => {
    const selector = [
      ".section-title",
      ".category-card",
      ".product-card",
      ".moment-card",
      ".kit-card",
      ".benefits .shell > div",
      ".story-image",
      ".story-grid > div:last-child",
      ".b2b-teaser .shell > div",
      ".instagram-grid a",
      ".location-grid > *",
      ".catalog-heading > *",
      ".desktop-filters",
      ".product-detail > *",
      ".cart-item",
      ".order-summary",
      ".business-benefits article",
      ".served span",
      ".interest-grid > *",
      ".editorial-grid > *",
      ".about-cards article",
      ".about-cta > *",
      ".simple-page-heading",
      ".contact-cards article",
    ].join(",");
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    elements.forEach((element) => {
      element.classList.add("reveal");
      const siblings = element.parentElement
        ? Array.from(element.parentElement.children).filter((child) => child.matches(selector))
        : [];
      const order = Math.max(0, siblings.indexOf(element));
      element.style.setProperty("--reveal-delay", `${Math.min(order, 7) * 55}ms`);
    });
    document.documentElement.classList.add("motion-ready");

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8%", threshold: 0.08 });

    elements.forEach((element) => observer.observe(element));
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        const added = [
          ...(node.matches(selector) ? [node] : []),
          ...Array.from(node.querySelectorAll<HTMLElement>(selector)),
        ];
        added.forEach((element, index) => {
          element.classList.add("reveal");
          element.style.setProperty("--reveal-delay", `${Math.min(index, 7) * 55}ms`);
          observer.observe(element);
        });
      }));
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);
  const add = (product: Product, weight = product.weight, quantity = 1) => {
    setCart((current) => {
      const found = current.findIndex((item) => item.productId === product.id && item.weight === weight);
      if (found >= 0) return current.map((item, index) => index === found ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { productId: product.id, weight, quantity }];
    });
    toast.success(`${product.name} adicionado ao carrinho.`);
  };
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  let page: ReactNode;
  if (pathname === "/" || !pathname) page = <HomePage onAdd={add} />;
  else if (pathname === "/produtos" || pathname === "/ofertas" || pathname.startsWith("/categoria/")) page = <CatalogPage pathname={pathname} onAdd={add} />;
  else if (pathname.startsWith("/produto/")) page = <ProductPage slug={pathname.split("/")[2]} onAdd={add} />;
  else if (pathname === "/carrinho") page = <CartPage cart={cart} setCart={setCart} />;
  else if (pathname === "/para-estabelecimentos") page = <EstablishmentsPage />;
  else if (pathname === "/sobre") page = <AboutPage />;
  else if (pathname === "/contato") page = <ContactPage />;
  else page = <main className="page-main"><div className="shell empty-state"><h1>Página não encontrada</h1><Link className="button button--wine" href="/">Voltar ao início</Link></div></main>;
  return <><Header cartCount={cartCount} />{page}<Footer /><MobileBottomNav cartCount={cartCount} /><a className="floating-whatsapp" href={whatsapp("5551991835544", "Olá! Gostaria de atendimento da ALFFREDO.")} target="_blank" rel="noreferrer" aria-label="Falar com a ALFFREDO pelo WhatsApp"><Phone size={23} /></a><Toaster position="top-center" richColors /></>;
}

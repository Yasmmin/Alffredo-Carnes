# ALFFREDO Carnes

Aplicação web moderna da **ALFFREDO Carnes**, tradicional casa de carnes e distribuidora de Porto Alegre/RS (desde os anos 1960). O projeto oferece catálogo completo de cortes, cálculo de pesos e valores estimados, carrinho de compras com persistência local, filtros dinâmicos, busca, simulações para estabelecimentos B2B e integração direta com atendimento via WhatsApp.

---

## 🚀 Tecnologias Utilizadas

- **React 19** — Biblioteca declarativa para construção de interfaces reativas.
- **TypeScript 5** — Tipagem estática e segurança de código.
- **Vite 8** — Ferramenta de build ultrarrápida e servidor de desenvolvimento instantâneo.
- **Tailwind CSS v4** — Framework de estilização baseado em classes utilitárias e variáveis modernas de tema.
- **Radix UI / Shadcn UI Primitives** — Componentes acessíveis (Drawer, Accordion, Select, Radio Group, Skeleton, etc.).
- **Lucide React** — Ícones vetoriais leves e consistentes.
- **Sonner** — Notificações elegantes de feedback ao usuário (toasts).

---

## 🏛️ Arquitetura do Projeto (Monólito Modular)

O projeto foi estruturado seguindo o padrão de **Monólito Modular por Funcionalidades** (*Feature-based Modular Monolith*), facilitando a manutenção, escalabilidade e clareza das responsabilidades:

```
src/
├── app/                              # Configurações globais e infraestrutura da aplicação
│   ├── layout/                       # Layouts principais (Header, Footer, MobileBottomNav, AppLayout)
│   ├── routes/                       # Roteamento SPA cliente (Router, Link, useRouter)
│   ├── styles/                       # Estilos globais, temas e animações CSS
│   └── App.tsx                       # Componente raiz da aplicação
├── features/                         # Módulos funcionais e isolados de domínio
│   ├── catalog/                      # Módulo de catálogo, filtros e coleções
│   │   ├── components/               # CatalogPage, CatalogFilters, CategoryRail, MomentGrid, KitsSection
│   │   ├── data/                     # Dados de categorias, momentos e kits
│   │   ├── types/                    # Tipagens específicas de filtros e catálogo
│   │   └── utils/                    # Funções de busca, filtragem e ordenação
│   ├── products/                     # Módulo de produtos e cortes de carnes
│   │   ├── components/               # ProductCard, ProductGrid, ProductPhoto, Quantity, ProductDetailPage
│   │   ├── data/                     # Dados demonstrativos de cortes (products.ts)
│   │   ├── types/                    # Tipagem de produto (Product, ProductCategory)
│   │   └── utils/                    # Funções de precificação e localização de produtos
│   ├── cart/                         # Módulo de carrinho de compras
│   │   ├── components/               # CartPage, CartItemRow, CartSummary
│   │   ├── hooks/                    # Hook customizado useCart com persistência em LocalStorage
│   │   ├── types/                    # Tipagens de CartItem e DetailedCartItem
│   │   └── utils/                    # Cálculos de subtotal e contagem de itens
│   ├── checkout/                     # Módulo de checkout e finalização
│   │   ├── components/               # FulfilmentSelector (Entrega vs Retirada)
│   │   └── utils/                    # Gerador de links e mensagens estruturadas para WhatsApp
│   ├── establishments/               # Módulo corporativo / B2B para restaurantes e cozinhas
│   │   ├── components/               # EstablishmentsPage, InterestForm
│   │   └── data/                     # Benefícios para empresas e segmentos atendidos
│   ├── institutional/                # Páginas institucionais e de contato
│   │   └── components/               # AboutPage, ContactPage, LocationSection
│   └── home/                         # Página inicial
│       └── components/               # HomePage
├── shared/                           # Recursos compartilhados entre múltiplos módulos
│   ├── components/                   # Componentes reutilizáveis (Logo, SearchForm, SectionTitle, ui/)
│   ├── hooks/                        # Hooks utilitários (useMobile, useScrollReveal)
│   ├── types/                        # Tipos globais comuns
│   ├── utils/                        # Utilitários (cn, formatters, whatsapp)
│   └── constants/                    # Informações de contato, links sociais e endereços
├── public/                           # Ativos estáticos públicos (imagens de cortes, favicon, etc.)
├── index.html                        # Ponto de entrada HTML do Vite
├── main.tsx                          # Ponto de entrada React (src/main.tsx)
├── vite.config.ts                    # Configuração do Vite e aliases de importação
└── tsconfig.json                     # Configuração do compilador TypeScript
```

---

## 💻 Instruções para Rodar Localmente

### Pré-requisitos
- **Node.js** `>= 18.0.0` (recomendado Node 20+)
- **npm** `>= 9.0.0`

### Passo a Passo

1. **Clone ou navegue até a pasta do projeto:**
   ```bash
   cd Alffredo-Carnes-main
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   O projeto estará acessível em `http://localhost:3000` (ou na porta informada no terminal).

---

## 🛠️ Comandos Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com Hot Module Replacement (HMR). |
| `npm run build` | Valida as tipagens com TypeScript (`tsc -b`) e compila a aplicação para produção no diretório `dist/`. |
| `npm run preview` | Executa localmente o build de produção gerado no diretório `dist/`. |
| `npm test` | Executa a compilação de produção e roda a suíte de testes automatizados. |
| `npm run lint` | Executa o linter ESLint em todo o código-fonte em `src/`. |

---

## ✨ Funcionalidades Principais Preservadas

- **Navegação Completa**: Início, Catálogo por Categoria (Bovinos, Suínos, Aves, Churrasco, Kits, Acompanhamentos), Ofertas, Detalhes do Produto, Para Estabelecimentos, Sobre e Contato.
- **Catálogo & Busca**: Filtragem em tempo real por categoria, ocasião, tipo de corte, faixa de preço, disponibilidade e ordenação por destaques/preço.
- **Carrinho com LocalStorage**: Adição de cortes com seleção de peso aproximado, alteração de quantidade, persistência automática no navegador e notificação visual com Sonner.
- **Finalização pelo WhatsApp**: Criação automática do resumo do pedido com formato amigável para envio direto ao atendimento comercial da loja.
- **B2B / Para Estabelecimentos**: Apresentação da frota frigorificada, inspeção sanitária S.I.M. 039-E e formulário de interesse de fornecimento.
- **Animações Editoriais**: Animações de entrada com *Scroll Reveal* (IntersectionObserver) respeitando a preferência de movimento reduzido do sistema operacional.

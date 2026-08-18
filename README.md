# 🚗 Car Store — White Label

White label completo para loja de carros: **monorepo** com **Express**, **React puro** (Vite, sem framework de app) seguindo **Feature-Sliced Design** e **SQLite**.

## Stack

| Peça | Tecnologia |
| --- | --- |
| Monorepo | pnpm workspaces (`apps/*`, `packages/*`) |
| API | Express 4 + TypeScript (tsx), SQLite via `node:sqlite` (zero dependências nativas) |
| Web | React 18 puro + react-router-dom + Vite, estruturado em FSD |
| Banco | SQLite (arquivo em `apps/api/data/carstore.db`) |
| White label | Tabela `brand` + CSS variables aplicadas em tempo real |

## Como rodar

```bash
pnpm install        # instala tudo
pnpm build          # build da web (apps/web/dist)
pnpm start          # sobe a API em http://localhost:3001 (serve API + web)
```

Depois abra **http://localhost:3001** — a loja inteira (frontend + API + imagens) roda na mesma porta.

### Modo desenvolvimento (hot reload)

```bash
pnpm dev   # API (tsx watch :3001) + Vite (:5173) em paralelo
```

Em dev o Vite faz proxy de `/api` e `/images` para a API.

### Utilidades

```bash
pnpm db:reset   # apaga o banco e re-seeda (10 carros + marca padrão)
```

## White label

A identidade da loja (nome, tagline, cor primária, telefones, endereço, WhatsApp) vive na tabela `brand` e é exposta em `GET /api/brand`. O frontend aplica a cor primária em CSS variables (`--brand-primary`, `--brand-contrast`) no load — **trocar a marca no painel re-tematiza a loja inteira em tempo real** (header, hero, botões, preços, links de contato).

Painel: **http://localhost:3001/admin** → aba *Marca & White Label*.

## API

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/api/health` | Status da API |
| GET | `/api/cars?search=&make=&minPrice=&maxPrice=&status=&sort=` | Lista com filtros/ordenação |
| GET | `/api/cars/makes` | Marcas distintas |
| GET | `/api/cars/:id` | Detalhe |
| POST | `/api/cars` | Cria |
| PUT | `/api/cars/:id` | Atualiza |
| DELETE | `/api/cars/:id` | Remove |
| GET | `/api/brand` | Marca atual |
| PUT | `/api/brand` | Atualiza marca (white label) |

Sort: `newest` (padrão) · `price_asc` · `price_desc` · `year_desc` · `mileage_asc`

## Estrutura (FSD)

```
apps/web/src
├── app/          # bootstrap, router, providers, estilos globais
├── pages/        # home, car-detail, admin (composição de widgets)
├── widgets/      # top-bar, hero, footer, car-list, car-detail, contact-cta, stock-manager
├── features/     # car-filter, car-form, brand-settings (ações do usuário)
├── entities/     # car (api + hooks + ui), brand (contexto + api)
└── shared/       # api client, formatters, ui kit (botões, campos, badges…)
```

Regra de dependência respeitada: `app → pages → widgets → features → entities → shared`.
Tipos de domínio compartilhados entre API e Web vivem em `packages/shared` (`@cs/shared`).

```
apps/api/src
├── config/   # env (porta, diretório do banco)
├── db/       # conexão node:sqlite, schema, seed, reset
├── routes/   # cars, brand
├── app.ts    # app express (CORS, estáticos, SPA fallback, erros)
└── server.ts # listen
```

## Observações

- `node:sqlite` é a implementação SQLite embutida do Node (≥ 22.13); não há binários nativos para compilar.
- Imagens de carro são SVGs locais em `apps/api/public/images` (funcionam offline).

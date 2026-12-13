# MboaChop Web — RIA 305 Units 1–3

Cumulative web front-end project for **RIA 305 (Rich Internet Applications)** covering Units 1 through 3:

- **Unit 1 (*Web Platform & RIA Architecture*):** Chez Maman Suzanne's menu delivered three ways — MPA (`public/menu.html`), SPA (`index.html` + `src/main.ts`), and SSR (`scripts/ssr.ts`, `src/server/menu-server.ts`) — plus critical rendering path, event loop, ETag revalidation, and `localStorage` helpers.
- **Unit 2 (*TypeScript for the Browser*):** Typed catalogue (`Meal | Produce`), order types and state machine (`never`-checked), Zod boundary validation (`src/model/schemas.ts`, `src/model/vendor-schema.ts`), generic `fetchJson<T>`, `loadShop`, basket model with limits (`src/basket/basket.ts`, `note.ts`), whole-FCFA totals (`src/basket/totals.ts`), and property-style tests.
- **Unit 3 (*DOM, Events and Accessibility*):** Accessible customer basket page (`basket.html` + `public/basket.css` + `src/customer.ts`), vanilla-DOM basket widget (`src/widget/*`) with delegated listeners, custom `basketchange` events, polite live-region announcements, roving-`tabindex` filter toolbar, focus management after removal, keyboard shortcuts (`Escape` and `Delete`), automated accessibility rules (`src/a11y/audit.ts`, `images.ts`), and WCAG contrast grading (`src/a11y/contrast.ts`, `grade.ts`).

## Scripts

```sh
npm ci             # install exact pinned dependencies
npm run dev        # http://localhost:5173/ (menu SPA), /menu.html (MPA), /basket.html (basket)
npm test           # run all 52 checkpoint & exercise suites (167 tests)
npm run typecheck  # tsc --noEmit
npm run seed       # validate products, vendors, and orders JSON against Zod schemas
npm run ssr        # print the server-rendered menu HTML
npm run ssr:serve  # serve GET /menu over HTTP (PORT=4174 by default)
npm run build      # type-check, then build both pages (index.html + basket.html) to dist/
```

## Project Layout

| Path | What it holds |
|---|---|
| `index.html`, `src/main.ts` | Unit 1 SPA menu page (with defensive last-vendor persistence) |
| `public/menu.html`, `public/menu.css` | Unit 1 static MPA menu page |
| `basket.html`, `public/basket.css`, `src/customer.ts` | Unit 3 accessible customer basket page (with Escape & Delete keyboard handlers) |
| `public/data/` | Seed JSON files (`chez-maman-suzanne.json`, `products.json`, `orders.json`, `vendors.json`) |
| `src/lib/`, `src/lab/`, `src/menu/`, `src/server/` | Unit 1–2 utilities, event-loop/CRP labs, renderers, and SSR HTTP server |
| `src/model/`, `src/basket/` | Unit 2 typed models, Zod schemas, filters, basket rules, notes, and totals |
| `src/widget/`, `src/a11y/` | Unit 3 DOM widget modules and accessibility / contrast checkers |
| `src/checkpoints/unit1/` | Unit 1 step checkpoints (`step01`–`step12`) and exercises (`ex01`–`ex05`) |
| `src/checkpoints/unit2/` | Unit 2 step checkpoints (`step01`–`step12`) and exercises (`ex01`–`ex05`) |
| `src/checkpoints/unit3/` | Unit 3 step checkpoints (`step01`–`step12`) and exercises (`ex01`–`ex05`) |
| `scripts/` | `ssr.ts`, `serve-ssr.ts`, and `check-seed.ts` |
| `exercises/` | Reference exercise guide (`exercises/README.md`) and Unit 1 overlays |

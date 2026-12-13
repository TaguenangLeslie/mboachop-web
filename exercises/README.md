# MboaChop Web — Units 1–3 Exercises Guide

All 15 "Try it" exercises across **Unit 1**, **Unit 2**, and **Unit 3** are implemented in `src/` and verified by their acceptance tests in `src/checkpoints/unit1/`, `src/checkpoints/unit2/`, and `src/checkpoints/unit3/`.

## Quick Verification

```sh
npm run typecheck       # Verify TypeScript strict types across all files
npm test                # Run all Units 1–3 step and exercise tests
npm test -- unit1/ex    # Run Unit 1 exercises (ex01–ex05)
npm test -- unit2/ex    # Run Unit 2 exercises (ex01–ex05)
npm test -- unit3/ex    # Run Unit 3 exercises (ex01–ex05)
```

---

## Unit 1 Exercises (`src/checkpoints/unit1/`)

1. **`ex01` — Vendor Opening Hours** (`src/lib/opening.ts`, `ex01-opening.test.ts`)
   - `isOpenAt(vendor, time)` checks inclusive `opensAt <= time` and exclusive `time < closesAt` using `Pick<Vendor, "opensAt" | "closesAt">`.
2. **`ex02` — Event Loop Order with `await`** (`src/lab/pay.ts`, `ex02-pay.test.ts`)
   - `payClicked(log)` demonstrates synchronous execution before `await`, caller continuation, microtask queue ordering, and `setTimeout(..., 0)` running last.
3. **`ex03` — Defensive `localStorage` Persistence** (`src/lib/last-vendor.ts`, `ex03-last-vendor.test.ts`)
   - `rememberVendor(id, storage)` and `lastVendor(storage)` persist `"mboachop:last-vendor"` safely inside `try/catch`.
4. **`ex04` — HTTP Cache Revalidation with `ETag`** (`src/lib/revalidate.ts`, `ex04-revalidate.test.ts`)
   - `isStillFresh(url, etag, fetchFn)` sends `If-None-Match` and checks for `304 Not Modified`.
5. **`ex05` — Minimal HTTP SSR Server** (`src/server/menu-server.ts`, `ex05-menu-server.test.ts`)
   - `menuServer(menu)` serves `GET /menu` with `renderMenuPage(menu)` (`200 text/html; charset=utf-8`) and responds `404` `{ "detail": "Not Found" }` for all other routes.

---

## Unit 2 Exercises (`src/checkpoints/unit2/`)

1. **`ex01` — Meals Clarisse Can Afford** (`src/model/filters.ts`, `ex01-meals.test.ts`)
   - `isMeal` type predicate and `mealsFor(products, filter)` filtering available `Meal[]` by optional `spicy` and `maxPrice`.
2. **`ex02` — Vendor Zod Schema** (`src/model/vendor-schema.ts`, `ex02-vendor.test.ts`)
   - `VendorSchema` validates `vendors.json` (UUIDs, phone `^6[0-9]{8}$`, `HH:MM` format, and `.refine()` ensuring `opensAt < closesAt`).
3. **`ex03` — Basket Line Note** (`src/basket/note.ts`, `ex03-note.test.ts`)
   - `setNote(basket, productId, note)` trims notes, enforces `MAX_NOTE = 140`, and omits the `note` property (never `null`) when blank.
4. **`ex04` — Generic `groupBy`** (`src/lib/group-by.ts`, `ex04-group-by.test.ts`)
   - `groupBy<T, K>(items, keyOf)` groups any `Iterable<T>` into `Map<K, T[]>` preserving literal union key inference.
5. **`ex05` — Price Every Seed Order** (`src/lib/price-orders.ts`, `ex05-price-orders.test.ts`)
   - `priceOrders(fetchFn)` loads shop data with `loadShop`, prices each order with `totals` sorted oldest-first by UTC timestamp, and propagates failures as `Loaded`.

---

## Unit 3 Exercises (`src/checkpoints/unit3/`)

1. **`ex01` — Grade a Colour Pair** (`src/a11y/grade.ts`, `ex01-grade.test.ts`)
   - `grade(fg, bg)` computes WCAG contrast ratio rounded to 2 decimals and classifies `"AAA"`, `"AA"`, `"AA large text only"`, or `"fail"`.
2. **`ex02` — Seventh Accessibility Rule (`img` `alt`)** (`src/a11y/images.ts`, `ex02-images.test.ts`)
   - `imageFindings(doc)` flags `<img>` elements missing an `alt` attribute while allowing `alt=""` for decorative images.
3. **`ex03` — Escape Resets Quantity** (`src/widget/escape.ts`, `ex03-escape.test.ts`)
   - `connectEscape(catalogue)` resets focused quantity inputs to `"1"` and selects the text when `Escape` is pressed.
4. **`ex04` — Delete Key Removes Basket Line** (`src/widget/delete-key.ts`, `ex04-delete-key.test.ts`)
   - `connectDeleteKey(lines)` delegates `Delete` on any basket-line control to its `[data-action="remove"]` button so live-region and focus rules apply.
5. **`ex05` — Debounced Quiet Status Line** (`src/widget/quiet-status.ts`, `ex05-quiet-status.test.ts`)
   - `connectQuietStatus(root, status, delay = 500)` debounces rapid `basketchange` announcements so screen readers hear only the final state.

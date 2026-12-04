# Project memory

## Product intent & audience

- Clone of the live Tekshop UK electronics e-commerce homepage (tekshop.co.uk), implemented from reference design; user communicates in Bengali but site content is English.
- Target: web-first storefront users on desktop, with functional tablet/mobile responsiveness (font sizing, mobile menu, horizontal scrolling).
- Production-worthy interactivity, not static: working search, category scrolling, basket count, wishlist, newsletter confirmation.

## Brand personality & voice

- Electronics-retail feel: dense, energetic, promo-heavy (colorful gaming hero, promo bands, trust/benefit content, reviews).
- Real Tekshop positioning folded in: home/gaming/business laptops, desktop PCs, new + refurbished deals, free next-day delivery, up-to-40%-off home laptops messaging.

## Visual design & UX direction

- Section hierarchy: compact utility header → dark category nav → colorful gaming hero → brand row → refurbished-tech recommendations → categories → promo cards → gaming section → Lenovo-style banner → product grid → customer benefits → reviews → newsletter → dense footer.
- Real product photography on cards; product comparison blocks.
- Interactions: search input, horizontally scrollable category/product rails, add-to-basket feedback, wishlist toggles, mobile hamburger menu, newsletter confirmation state.
- Responsive typography scaled per breakpoint (desktop/tablet/mobile); compact type on small screens.

## Decisions, constraints & rationale

- Stack: Next.js, TypeScript, Tailwind CSS, Node.js; shadcn/ui and lucide-react only (per `.bolt/prompt` package guidance).
- Live site couldn't be fetched directly; design/copy aligned via search-indexed Tekshop content plus the provided reference layout.
- Build and TypeScript checks pass; `"use client"` used where hooks appear in Server Component files.
- Homepage was built as a complete replacement layout rather than patching a near-blank starter.
- **pnpm is the package manager**: `pnpm-lock.yaml` generated, old npm lockfile removed; use pnpm for installs/scripts.
- **All real contact details replaced with dummy/demo content** (user request): phone `+44 20 7946 0958`, email `hello@demo-techshop.test`, address `42 Example Street, Manchester`, demo Facebook/Instagram/YouTube anchor links — avoid reintroducing real Tekshop contact info.
- Persistent local dev server can't be kept running in this environment; project is kept run-ready with successful `pnpm build` + type check instead.

## Open questions & assumptions

- Exact product names/images are stand-ins pending final assets; direct scrape of live Tekshop content not done.
- Backend (Node.js) behavior limited to frontend interactions — no confirmed API/data layer.
- Inner pages (product detail, cart, checkout) undecided; only homepage exists so far.
- Whether user wants a dedicated contact page (vs. footer-only dummy contact info) is not yet clarified.
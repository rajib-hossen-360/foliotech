# Foliotech

A modern electronics and tech e-commerce storefront built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

## Live Demo

- **Live Site:** [https://foliotech-psi.vercel.app/](https://foliotech-psi.vercel.app/)

## Features

- **Custom Brand Identity:** Foliotech geometric leaf-tech SVG logo (`components/brand-logo.tsx`) and vector favicon (`app/icon.svg`)
- **Interactive Product Search:** Real-time filtering across product names and specs
- **Category Carousel:** Horizontally scrollable category showcase
- **Shopping Basket & Newsletter:** Interactive basket item counter and newsletter subscription state
- **Responsive Design:** Adapted layouts for desktop, tablet, and mobile screens with a collapsible mobile navigation menu

## Tech Stack

- **Framework:** Next.js 13 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS & custom CSS
- **UI & Icons:** shadcn/ui primitives, Lucide React
- **Package Manager:** pnpm

## Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Run the development server:**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `pnpm dev` — Start development server
- `pnpm build` — Create production build
- `pnpm start` — Start production server
- `pnpm typecheck` — Run TypeScript type checking (`tsc --noEmit`)
- `pnpm lint` — Run ESLint (`next lint`)

# Uniserved Website (Next.js)

Marketing site for Uniserved, converted from the static React + Babel prototype to **Next.js 15** with **Tailwind CSS v4**.

## Development

From the repo root:

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- **Next.js 15** (App Router)
- **React 19**
- **Tailwind CSS v4** (`@import "tailwindcss"` in `app/globals.css`)
- **next/font** for Manrope, JetBrains Mono, and Fraunces

## Project layout

| Path | Purpose |
|------|---------|
| `app/` | Next.js routes, layout, global styles |
| `components/` | Page sections and UI (ported from `*.jsx`) |
| `lib/` | Shared constants |
| `../` (repo root) | Original Babel-in-browser prototype (`index.html`, `*.jsx`) |

Design tokens and section styles live in `app/globals.css` (ported from `styles.css`). Tailwind is wired for new utilities; migrate class-by-class over time.

## Production build

```bash
npm run build
npm start
```

## Legacy prototype

The original single-page prototype lives one level up (`../index.html`, `../app.jsx`, etc.). Run `npx serve` from the repo root if you need the old setup.

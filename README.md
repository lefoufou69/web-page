# Site vitrine — étape 1

Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion.

## Commandes

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
```

## Stack

- **Next.js 14** (App Router, RSC)
- **Tailwind CSS** avec tokens custom (cf. `tailwind.config.ts`)
- **Framer Motion** pour les apparitions (entry + scroll)
- **Geist Sans / Mono + Inter** via `next/font`
- **lucide-react** pour les icônes
- Pattern `class-variance-authority` pour les variants (Button)

## Arborescence

```
app/                # routes & layout
components/
  ui/               # primitives réutilisables (Button, Card, Container)
  layout/           # Header
  primitives/       # StatusDot, DotGrid, BrowserMockup, SectionTitle
  motion/           # FadeUp wrapper
  sections/         # Hero (puis Work, Services, Contact…)
lib/                # utilitaires (cn)
```

## Étape actuelle

Fondations + Header sticky + Hero. Prochaines sections livrées après
validation.

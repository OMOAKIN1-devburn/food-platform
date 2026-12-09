# Design System

## Direction

Warm, clean, appetising, editorial. No purple gradients, no emojis (Lucide icons only), no fake reviews or stats. Square-ish edges, minimal borders, subtle transitions only.

## Typography

- Headings: Fraunces (`font-display`)
- Body/UI: DM Sans (`font-sans`)
- Loaded with `next/font/google` in `src/app/layout.tsx`

## Colour tokens (defined in `src/app/globals.css`)

cream #fbf6ee (background), sand #f1e7d6, ink #2a1f1a (text), muted #6f6259, line #e3d6c1, chili #c8421f (primary), chili-dark #a3330f, turmeric #e3a62f (accent), palm #3f5b3a (success/open).

## Components

- `Button` (primary / secondary / ghost, disabled state)

## Rules

- Primary action is always chili.
- Use palm for "open" and success states only.
- Live reference: /design

## Decision log

- Phase 1: chose Fraunces + DM Sans for a warm editorial feel.

# SHEBUILDS AI — Waitlist Site

Editorial, Awwwards-style single-page waitlist site for **SHEBUILDS AI**, a sub-brand of Florette Vervloet. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lenis smooth scrolling. Integrates a MailerLite embedded form for signups.

## Stack

- **Next.js 14+** (App Router) + **TypeScript**
- **Tailwind CSS** with brand color tokens
- **Framer Motion** — load + scroll-triggered animations
- **Lenis** — smooth scrolling
- **next/font/google** — Space Grotesk (display) + Inter (body)
- **MailerLite** — embedded waitlist form (account `303549`, form `k3uMPR`)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
```

## Deploy to Vercel

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Framework preset is auto-detected as **Next.js** — no extra config needed.
4. Deploy. The MailerLite universal script loads client-side, so the form works out of the box.

No environment variables are required.

## Swapping the MailerLite form later

Two values control the integration:

- **Account ID** — in `app/layout.tsx`, the line `ml('account', '303549');` inside the MailerLite Universal `<Script>`.
- **Form ID** — in `components/WaitlistForm.tsx`, the `data-form="k3uMPR"` attribute on the `.ml-embedded` div.

Replace either value to point at a different MailerLite account or form. Do not restyle the form internals — MailerLite renders them.

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata, MailerLite script
  page.tsx          Single-page composition
  globals.css       Tailwind layers, marquee + cursor + Lenis styles
  favicon.svg       Brand favicon placeholder
components/
  SmoothScroll.tsx  Lenis init + anchor-link smooth scroll (client)
  Cursor.tsx        Custom Signal Green dot cursor (mouse only)
  Reveal.tsx        whileInView fade + Y-translate wrapper
  Section.tsx       Dark/light section shell with optional Signal rule
  Header.tsx        Sticky wordmark + Wachtlijst anchor
  Hero.tsx          Oversized H1 with line reveal on load
  Recognition.tsx   Section 2
  Marquee.tsx       CSS infinite marquee, pauses on hover
  Problem.tsx       Section 3
  WhatIsIt.tsx      Section 4
  WhyWaitlist.tsx   Section 5
  WaitlistForm.tsx  Section 6 — MailerLite embed
  Closing.tsx       Section 7
  Footer.tsx        Footer with Signal rule
tailwind.config.ts  Brand tokens + marquee keyframes
```

## Design / brand notes

- **Color tokens:** `moss #002926`, `signal #c9f204`, `cobalt #425dfb`, `software #dedfdb`, `white #ffffff`, `black #1a1a1a`.
- Sections strictly alternate dark (Moss) and light (Software Grey) — no two Moss sections back-to-back. The marquee is a Moss band placed only after a light section.
- Signal Green is accent-only (heading highlights, hover states, rules, marquee). Never a background, never body text.
- One Cobalt CTA per section maximum.

## Assumptions made

- **Signal Green index numbers in Section 5:** The brief asks for Signal Green index labels (`01/02/03`), but Section 5 sits on a light (Software Grey) background where Signal Green (`#c9f204`) fails WCAG AA contrast. To honor both the accent rule and the contrast requirement, the indices use **Cobalt Blue** on that light section. Signal Green is used for accents where it sits on Moss (hover states, marquee, rules, the "eerste lancering" highlight).
- **Section themes:** Hero (dark) → Recognition (light) → Marquee (Moss band) → Problem (light) → WhatIsIt (dark) → WhyWaitlist (light) → WaitlistForm (dark) → Closing (light) → Footer (dark). This keeps strict alternation and never stacks Moss sections.
- **Custom cursor** is enabled only on `(hover: hover) and (pointer: fine)` devices and hidden on touch.
- **Reduced motion:** the marquee animation is disabled under `prefers-reduced-motion`.
- **OG image:** none supplied, so OpenGraph uses text tags + brand `themeColor`. Drop an `app/opengraph-image.png` later to add a share image.
- All Dutch copy is rendered verbatim, unedited.

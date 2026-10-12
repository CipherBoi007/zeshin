# Zeshin — website (Next.js 14 · Tailwind · Framer Motion · Lenis)

Multi-page, statically generated, SEO-ready. Pages: `/`, `/products`, `/about`, `/team`, `/contact`.

## Run
```
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Before you ship
1. **Photos** — replace the 3 placeholders in `public/images/` (see README.txt there) with your real photos.
   Home "How we work" = blueprint, About = stairs + paper. Paths live in `lib/site.ts`.
2. **Contact form email** — copy `.env.example` to `.env.local`, add a Web3Forms access key (from https://web3forms.com). Without it, the form still works and logs submissions to the server console in development.
3. **Domain** — `SITE.url` in `lib/site.ts` (used for canonical URLs, sitemap, JSON-LD).
4. **Copy & Data** — all page text for services, products, team roles, beliefs, structured address (`ADDRESS`), and profile links (`COMPANY_LINKS`, `TEAM.links`) are in `lib/site.ts`.

## Where each animation lives
| Effect | File |
|---|---|
| Lenis smooth scroll (off for reduced-motion) | `components/SmoothScroll.tsx` |
| Fade-up 28px, once, 0.8s ease-out | `components/Reveal.tsx` |
| Masked line-by-line headline reveal | `components/MaskLines.tsx` |
| Hero Z: scale 0.8→1, parallax +120px, rotate 8°→16° | `components/HeroMark.tsx` |
| Header border after 24px, underline grow, mobile menu stagger + scroll lock | `components/Header.tsx` |
| Marquee 48s loop, pauses on hover | `components/Marquee.tsx` |
| Pulsing "In development" dot, tilted stamps | `components/ui.tsx` |
| Copy → "Copied" 2s | `components/CopyButton.tsx` |
| Sending…, success note, toast | `components/ContactForm.tsx` |
| Static grain overlay | `.grain` in `app/globals.css` |

Fonts are self-hosted via @fontsource (Playfair Display, Outfit, JetBrains Mono, Cormorant Garamond) — no Google Fonts request.

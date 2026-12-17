<div align="center">

<img src="public/og-image.jpg" alt="PIXOR — Visual Intelligence" width="100%" />

# PIXOR — Visual Intelligence

**A creative agency landing page where every section moves.**

Brand identity · UI/UX design · Web development · Motion direction

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)
![Oxlint](https://img.shields.io/badge/Oxlint-clean-000000?style=flat-square)

</div>

---

## ✨ Highlights

- **Fluid preloader** — Tiny5 pixel letters blur-rise in, eased 0→100% counter, ink curtain splits open into the hero
- **BlurText reveals** — word-by-word blur-to-sharp headlines across hero, sections, and CTA
- **Dither hero** — animated Bayer-dither wave field (sage melting into accent red), blurred and radially masked over solid ink
- **Custom cursor** — accent dot with dither-particle trail, inverse-blend lens over clickable content, white on accent surfaces, rotating "PIXOR • VIEW CASE •" disc over projects
- **Adaptive glass header** — Arche-style dual-tint GradualBlur that crossfades over dark/light sections, ghost-glass CTA button
- **Everything interactive** — process accordion, project filters + case-study modal, expanding service cards, pricing tabs with count-up prices, team selector, testimonial carousel, FAQ accordion — all auto-cycling only while in view, pausing on hover
- **Floating scroll progress** — frosted pill with Tiny5 percentage and back-to-top
- **SEO ready** — Open Graph + Twitter cards, JSON-LD Organization schema, canonical, theme color

## 🎨 Design system

| Token | Value | Role |
| --- | --- | --- |
| Ink | `#110e0d` | Dark surfaces, text |
| Accent | `#f5331f` | Primary / interactive |
| Cream | `#f5f3ea` | Light background |
| Sage | `#e8e8d8` | Secondary surface |
| Olive | `#656457` | Muted text |

**Type:** Inter (sans) · Instrument Serif italic (display accents) · Tiny5 (pixel logo/numerals, self-hosted via Fontsource)

Layout: 1320px container, fluid `clamp()` typography, full-viewport hero.

## 🧩 Sections

Hero (dither + marquee) → Manifesto (BlurText + count-up stats) → Process → Selected Works (watermark band, filters, modal) → Services → Pricing → Team → Testimonials → FAQ → CTA + contact footer with giant half-cut PIXOR wordmark.

## 🚀 Run locally

```bash
npm install
npm run dev
```

```bash
npm run build    # production build
npm run lint     # oxlint
```

## 🗂 Structure

```text
src/
├─ components/        # Nav, Hero, Work, Services, Pricing, Team, …
│  └─ ui/             # shadcn-style Input / Label / Select / Textarea
├─ data/content.js    # all copy & content in one place
└─ lib/utils.js       # cn() helper
public/
└─ og-image.jpg       # 1200×630 social share image
```

## ♿ Accessibility

Keyboard-operable cards/carousel/modal, ARIA labels and roles, `prefers-reduced-motion` respected across animations, cursor enhancements only on fine-pointer devices.

---

<div align="center">

**PIXOR** — Visual Intelligence · Now booking Q1 2027 projects · hello@pixor.studio

</div>

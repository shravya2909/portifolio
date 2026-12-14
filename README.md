# Shravya Gadupuri | Portfolio

A Next.js (App Router) portfolio with real case-study pages per project, built with TypeScript, Tailwind CSS v4, Framer Motion (`motion`) and Lenis smooth scroll.

## Structure

```
app/
  layout.tsx          Fonts, nav, footer, grain overlay, scroll progress, smooth scroll
  page.tsx             Home page (assembles all sections)
  template.tsx          Per-route fade/slide-in transition
  work/[slug]/page.tsx  Case-study template, one static page per project
  globals.css          Design tokens (Tailwind v4 @theme) ported from the original CSS
components/            One file per section/UI piece (Hero, Nav, ProjectCard, Reveal, ...)
lib/                   Typed content: projects.ts, experience.ts, education.ts, skills.ts, volunteering.ts, icons.tsx
public/
  img/                  Portrait + project screenshots
  Shravya CV.pdf        Résumé, linked from the nav, hero and footer (the current résumé)
legacy/                 The previous static HTML/CSS/JS site, kept as-is for reference
```

## Running locally

```
npm install
npm run dev
```

Then open `http://localhost:3000`.

```
npm run build   # production build + type check
npm run lint    # ESLint
```

## Design system

- **Palette:** charcoal / oxblood maroon / cream, carried over from the original site and defined as Tailwind theme tokens in `app/globals.css` (`bg-charcoal`, `bg-maroon`, `text-cream`, etc.).
- **Type:** Fraunces (serif, display/headings), Inter (sans, body), Parisienne (script, reserved for the sign-off signature), all loaded via `next/font/google` in `app/layout.tsx`.
- **Motion:** Lenis smooth scroll site-wide; Framer Motion `whileInView` reveals (`components/Reveal.tsx`); a kinetic masked hero headline; a scroll-linked parallax watermark and timeline rail; magnetic hover on primary buttons (`components/MagneticButton.tsx`). Every animation collapses to a static state under `prefers-reduced-motion`.
- **Case studies:** each project in `lib/projects.ts` renders at `/work/[slug]` with a Problem → What I built → Impact → Stack structure, instead of the old modal.

## Updating content

- **Projects:** edit `lib/projects.ts`. Each entry's `slug` becomes its `/work/<slug>` route. Add a screenshot in `public/img/projects/` and set `image`/`imageAlt` to show it instead of the project's icon.
- **Experience / education / skills / volunteering:** edit the corresponding file in `lib/`.
- **Hero photo:** swap `public/img/portrait-cutout.png`; if its pixel dimensions differ from 651×1024, update the `aspectRatio` style in `components/Hero.tsx`.
- **Résumé:** replace `public/Shravya CV.pdf` with the same filename, or update the `href` (URL-encoded as `/Shravya%20CV.pdf`) in `components/Hero.tsx`, `components/Nav.tsx` and `components/Footer.tsx` if the filename changes. `public/resume2026.pdf` is the prior version, kept but no longer linked.

## Browser support

Targets evergreen browsers (Chrome, Firefox, Safari, Edge). No polyfills included.

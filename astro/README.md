# Ethica Group website (Astro)

Rebuild of the Ethica Group Ltd site in [Astro](https://astro.build). Copy, links, logos and imagery come from the original HTML pack. The design, structure and code are new.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site written to dist/
npm run preview   # serve the built site locally
```

Node 22+ is required. A ready-built copy is already in `dist/`. Upload that folder to any static host, such as Netlify, Vercel, Cloudflare Pages or GitHub Pages.

## Where things live

| What | File |
| --- | --- |
| **All copy and links**: services, speaking, podcasts, research, affiliations, Calendly, email | `src/data/site.ts` |
| Colours, type and buttons | `src/styles/global.css` |
| Page layout, meta tags and structured data | `src/layouts/Base.astro` |
| Header, footer, CTA band and hexagon motif | `src/components/` |
| Pages | `src/pages/` (`services/[slug].astro` builds Assess, Architect and Advise) |
| Photos (optimised to WebP at build time) | `src/assets/` |
| Logos and icons (served as-is) | `public/` |

To add a talk or podcast, add an entry to `speaking` or `podcasts` in `site.ts` and put its image in `src/assets/appearances/`.

## URLs

`/`, `/services/`, `/services/assess/`, `/services/architect/`, `/services/advise/`, `/about/` (with `#speaking` and `#podcasts`) and `/research/`.

If the old `.html` URLs are live anywhere, set up redirects from them on the host.

## Before launch

- Set `site` in `astro.config.mjs` to the real domain. It is currently `https://ethicagroup.ai`, which is assumed from the email address.
- Add a proper 1200×630 social sharing image. It currently uses the logo.
- Fonts (Cinzel and Montserrat) are self-hosted, so the site makes no calls to Google Fonts.

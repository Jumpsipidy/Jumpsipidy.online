# jumpsipidy.online

Personal bilingual website (Lithuanian and English) for **Elijas Damarodas** (**Jumpsipidy**).

Built with [Astro](https://astro.build/) as a static, fast, accessible website with structured SEO metadata and separated content modules.

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Project structure

- `src/data/site.ts` — Identity, domain (`https://jumpsipidy.online`), public links, and Schema.org JSON-LD builders.
- `src/data/projects.ts` — Bilingual project entries and case studies.
- `src/data/experiments.ts` — Prototypes and technical explorations.
- `src/data/journal.ts` — Bilingual journal entries.
- `src/i18n/routes.ts` — Mirrored Lithuanian (`/lt/...`) and English (`/en/...`) route pairs for hreflang and language switching.
- `src/i18n/translations.ts` — All UI and page copy in Lithuanian and English.
- `src/pages/sitemap.xml.ts` — Generates `/sitemap.xml` with `xhtml:link` hreflang alternates.
- `public/CNAME` — Custom domain configuration (`jumpsipidy.online`).
- `public/robots.txt` & `public/llms.txt` — Search crawler and AI discovery files.

## Search Console & Bing Webmaster Tools setup

1. **Deploy the site** (GitHub Pages via `.github/workflows/deploy.yml` or Vercel/Cloudflare Pages) and confirm `https://jumpsipidy.online` serves over HTTPS.
2. **Google Search Console**:
   - Add a **Domain** property for `jumpsipidy.online` and verify via the DNS TXT record at your domain registrar.
   - Open **Sitemaps** and submit `https://jumpsipidy.online/sitemap.xml`.
   - Use **URL Inspection** on `https://jumpsipidy.online/lt/` and `https://jumpsipidy.online/en/` to request initial indexing.
3. **Bing Webmaster Tools**:
   - Sign in and import directly from Google Search Console (or verify via DNS TXT).
   - Submit `https://jumpsipidy.online/sitemap.xml`.

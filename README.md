# jumpsipidy.online

Official bilingual personal website (English `/en/` and Lithuanian `/lt/`) for **Elijas Damarodas** (**Jumpsipidy**).

**Live site:** [jumpsipidy.online](https://jumpsipidy.online) · **RSS:** [jumpsipidy.online/rss.xml](https://jumpsipidy.online/rss.xml) · **LLM Dossier:** [jumpsipidy.online/llms.txt](https://jumpsipidy.online/llms.txt)

<a href="https://jumpsipidy.online">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/preview-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/preview-light.webp" />
    <img alt="jumpsipidy.online homepage preview" src="./docs/preview-light.webp" width="100%" />
  </picture>
</a>

## Highlights

- **Static Astro 5 architecture** with inlined CSS, non-blocking Google Fonts, LCP image preloading, and WebP/MP4 media optimization (~90% smaller than raw PNG/GIF assets).
- **Full bilingual routing & SEO/GEO** — mirrored `/en/` and `/lt/` routes with `hreflang` + `x-default`, canonical URLs, JSON-LD (`Person`, `WebSite`, `ProfilePage`, `SoftwareApplication`, `Article`, `BreadcrumbList`, `FAQPage`), `/sitemap.xml`, `/rss.xml`, `/robots.txt`, and `/llms.txt`.
- **Keyboard-first `⌘K` / `Ctrl+K` Command Palette** — accessible native `<dialog>` with diacritic-insensitive live search across pages, projects, journal posts, theme toggle, language switch, and email copy.
- **Interactive project showcases** — including the 3-stage visual evolution slider for [Socialinės Valandos](https://jumpsipidy.online/en/projects/socialines-valandos/) (`socialinesvalandos.dev`) and demo captures for [jumpsipidy tools](https://jumpsipidy.online/en/projects/jumpsipidy-tools/).

## Local development

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

## Project structure

- `src/data/site.ts` — Identity, domain (`https://jumpsipidy.online`), verified socials, and Schema.org JSON-LD builders.
- `src/data/projects.ts` — Bilingual project entries, evolution stages, and case studies.
- `src/data/experiments.ts` — Prototypes and technical explorations.
- `src/data/journal.ts` — Bilingual journal entries.
- `src/components/CommandPalette.astro` — Zero-dependency `⌘K` / `Ctrl+K` command palette.
- `src/i18n/routes.ts` — Mirrored English (`/en/...`) and Lithuanian (`/lt/...`) route pairs.
- `src/i18n/translations.ts` — All UI and page copy in English and Lithuanian.
- `src/pages/sitemap.xml.ts` & `src/pages/rss.xml.ts` — Generated XML sitemap and Journal RSS 2.0 feed.
- `public/CNAME`, `public/robots.txt`, `public/llms.txt` — Custom domain, crawler, and AI discovery files.

## Links

- **Website:** [jumpsipidy.online](https://jumpsipidy.online)
- **GitHub:** [github.com/Jumpsipidy](https://github.com/Jumpsipidy)
- **Contact:** [Jumpsipidy.business@gmail.com](mailto:Jumpsipidy.business@gmail.com)

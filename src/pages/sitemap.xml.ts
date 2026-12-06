import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { STATIC_ROUTES, PROJECT_ROUTES, JOURNAL_ROUTES } from '../i18n/routes';

export const prerender = true;

export const GET: APIRoute = () => {
  const pairs = [
    ...Object.values(STATIC_ROUTES),
    ...Object.values(PROJECT_ROUTES),
    ...Object.values(JOURNAL_ROUTES),
  ];

  const lastmod = '2026-12-06';

  const urls = pairs.flatMap((pair) => {
    const ltHref = `${SITE.domain}${pair.lt}`;
    const enHref = `${SITE.domain}${pair.en}`;
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="lt" href="${ltHref}" />`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${ltHref}" />`,
    ].join('\n');

    return [
      `  <url>\n    <loc>${ltHref}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
      `  <url>\n    <loc>${enHref}</loc>\n    <lastmod>${lastmod}</lastmod>\n${alternates}\n  </url>`,
    ];
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { JOURNAL_ARTICLES, getJournalUrl } from '../data/journal';

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toRfc822(isoDate: string): string {
  const date = new Date(`${isoDate}T12:00:00Z`);
  return date.toUTCString();
}

function escapeCdata(value: string): string {
  return value.replace(/]]>/g, ']]]]><![CDATA[>');
}

export const GET: APIRoute = () => {
  const sorted = [...JOURNAL_ARTICLES].sort((a, b) =>
    b.publishedIso.localeCompare(a.publishedIso)
  );

  const lastBuildDate = sorted[0]
    ? toRfc822(sorted[0].publishedIso)
    : new Date().toUTCString();

  const items = sorted
    .map((article) => {
      const url = `${SITE.domain}${getJournalUrl(article.id, 'en')}`;
      const bodyHtml = article.sections.en
        .flatMap((section) => {
          const blocks: string[] = [];
          if (section.heading) {
            blocks.push(`<h2>${escapeXml(section.heading)}</h2>`);
          }
          for (const paragraph of section.paragraphs) {
            blocks.push(`<p>${escapeXml(paragraph)}</p>`);
          }
          return blocks;
        })
        .join('\n');

      const categories = article.tags.en
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');

      return `    <item>
      <title>${escapeXml(article.title.en)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${toRfc822(article.publishedIso)}</pubDate>
      <author>${escapeXml(SITE.publicEmail)} (${escapeXml(SITE.name)})</author>
      <description>${escapeXml(article.excerpt.en)}</description>
      <content:encoded><![CDATA[${escapeCdata(bodyHtml)}]]></content:encoded>
${categories}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
     xmlns:atom="http://www.w3.org/2005/Atom"
     xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(`${SITE.name} (${SITE.handle}) — Journal`)}</title>
    <link>${SITE.domain}/en/journal/</link>
    <description>${escapeXml('Development notes, project case studies, and engineering reflections by Elijas Damarodas (Jumpsipidy).')}</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE.domain}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};

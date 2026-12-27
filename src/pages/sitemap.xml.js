// Built to /sitemap.xml so Google finds each public page at its canonical address
// (with the trailing slash GitHub Pages serves). List only pages that are indexable:
// noindex pages (404, generator, the unlisted home gym tour) and the redirect pages
// in static/ stay out.
import { newsletterFormUrl } from '../scripts/newsletter.js';

export function GET({ site }) {
  const paths = ['/', '/blog/', '/contact/', '/privacy/'];
  // subscribe.astro is noindex until the newsletter form is set up.
  if (newsletterFormUrl) paths.push('/subscribe/');

  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

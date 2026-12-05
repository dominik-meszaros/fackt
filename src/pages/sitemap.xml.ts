// sitemap.xml: every public page, built at deploy time. Linked from robots.txt.
import { getCollection } from 'astro:content';
import { servicePages } from '../data/servicePages';
import { niches } from '../data/niches';
import { site } from '../data/site';
import { publishedPosts } from '../data/blog';

export async function GET() {
  const work = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
  const posts = await publishedPosts();
  const free = (await getCollection('free')).filter((f) => !f.data.draft);
  const products = (await getCollection('products')).filter((p) => !p.data.draft);
  const pages: [string, string, string?][] = [
    ['/', '1.0'], ['/work', '0.9'], ['/services', '0.9'], ['/who-we-work-with', '0.8'], ['/audit', '0.8'], ['/roast', '0.6'], ['/book', '0.8'], ['/privacy', '0.3'], ['/tools/app-store-screenshot-sizes', '0.7'], ['/tools/saas-website-cost-calculator', '0.7'], ['/tools/saas-landing-page-checklist', '0.7'], ['/tools/churn-reason-tagger', '0.7'], ['/industries', '0.7'], ['/compare', '0.7'], ['/about', '0.7'], ['/recent', '0.6'],
    ...servicePages.map((s) => [`/services/${s.slug}`, '0.8'] as [string, string]),
    ...niches.map((n) => [`/${n.slug}`, '0.8'] as [string, string]),
    ...work.map((w) => [`/work/${w.id}`, '0.7'] as [string, string]),
    ...(posts.length ? [['/blog', '0.8'] as [string, string]] : []),
    ...posts.map((b) => [`/blog/${b.id}`, '0.7', new Date((b.data as any).updated ?? b.data.date).toISOString().slice(0, 10)] as [string, string, string]),
    ...free.map((f) => [`/free/${f.id}`, '0.6'] as [string, string]),
    ...products.map((p) => [`/p/${p.id}`, '0.7'] as [string, string]),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([p, pr, mod]) => `  <url><loc>${new URL(p, site.url).toString().replace(/\/$/, p === '/' ? '/' : '')}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}<priority>${pr}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}

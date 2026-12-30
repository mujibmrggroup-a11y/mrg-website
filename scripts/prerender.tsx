import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { ALL_ROUTES, SITE_ORIGIN, type RouteMeta } from '../src/routes';
import { COMPANY_INFO, SERVICES } from '../src/data/mrgData';

const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist');
const PUBLIC_DIR = path.resolve(import.meta.dirname, '..', 'public');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildJsonLd(route: RouteMeta): string {
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
  if (route.schemaType === 'Service' && route.serviceId) {
    const svc = SERVICES.find((s) => s.id === route.serviceId);
    if (svc) {
      return JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: svc.name,
        serviceType: svc.name,
        description: svc.description,
        url: canonicalUrl,
        areaServed: 'United Arab Emirates',
        provider: {
          '@type': 'Organization',
          name: COMPANY_INFO.legalName,
          alternateName: COMPANY_INFO.brandName,
          url: `${SITE_ORIGIN}/`,
          telephone: COMPANY_INFO.phone,
          email: COMPANY_INFO.email,
        },
      });
    }
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': route.schemaType === 'Organization' ? 'LocalBusiness' : route.schemaType,
    name: COMPANY_INFO.legalName,
    alternateName: COMPANY_INFO.brandName,
    description: route.description,
    url: canonicalUrl,
    foundingDate: String(COMPANY_INFO.foundedYear),
    telephone: COMPANY_INFO.phone,
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${COMPANY_INFO.addressLine1}, ${COMPANY_INFO.addressCompound}, 13C Street, ${COMPANY_INFO.addressLine2}`,
      postOfficeBoxNumber: '234675',
      addressLocality: 'Dubai',
      addressCountry: 'AE',
    },
  });
}

function injectHeadAndBody(template: string, route: RouteMeta, appHtml: string): string {
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
  const title = escapeHtml(route.title);
  const desc = escapeHtml(route.description);
  const jsonLd = buildJsonLd(route);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${desc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${desc}" />`
  );

  const extraHead = [
    `    <link rel="canonical" href="${canonicalUrl}" />`,
    `    <meta property="og:url" content="${canonicalUrl}" />`,
    `    <meta property="og:site_name" content="${escapeHtml(COMPANY_INFO.brandName)}" />`,
    `    <meta name="twitter:title" content="${title}" />`,
    `    <meta name="twitter:description" content="${desc}" />`,
    `    <script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n');

  html = html.replace('</head>', `${extraHead}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

function buildSitemapXml(): string {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ALL_ROUTES.map(
    (r) =>
      `  <url>\n    <loc>${SITE_ORIGIN}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${r.priority}</priority>\n  </url>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Build template missing at ${TEMPLATE_PATH}. Run vite build first.`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');

  for (const route of ALL_ROUTES) {
    const appHtml = renderToString(<App initialPath={route.path} initialSearch="" />);
    const fullHtml = injectHeadAndBody(template, route, appHtml);
    const outDir =
      route.path === '/' ? DIST_DIR : path.join(DIST_DIR, route.path.replace(/^\/|\/$/g, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf8');
  }

  const sitemap = buildSitemapXml();
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemap, 'utf8');
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemap, 'utf8');

  console.log(`Prerendered ${ALL_ROUTES.length} static HTML pages and generated sitemap.xml`);
}

main();

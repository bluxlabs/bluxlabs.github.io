import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import content from '../src/data/content.json' with { type: 'json' };
import { products } from '../src/data/products.js';
import { personUrl, productUrl, statementUrl } from '../src/lib/slug.js';
import {
  getStaticRoutes,
  personAliases,
  productAliases,
  resolveRoute,
  STANDALONE_ROUTES,
} from '../src/app/route-manifest.js';

const SITE = 'https://bluxlabs.com';
const OG_IMAGE = `${SITE}/assets/og-blux-share.png`;
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;
const OG_IMAGE_ALT = 'Blux Labs — Instruments first. Then the interface.';

const escape = value =>
  String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const serializeJsonLd = data => JSON.stringify(data).replace(/</g, '\\u003c');

const ORGANIZATION_LD = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Blux Labs',
  legalName: 'Blux Inc.',
  url: `${SITE}/`,
  logo: `${SITE}/assets/logo.svg`,
  image: OG_IMAGE,
  description:
    'Neurotechnology instruments and software for neuroimaging, 3D behavioral tracking, and laboratory data infrastructure.',
  email: 'contact@bluxlabs.com',
  naics: '334516',
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'SAM.gov UEI', value: 'SUR6V2YJJGW9' },
    { '@type': 'PropertyValue', propertyID: 'CAGE Code', value: '294Z3' },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales and research inquiries',
      email: 'contact@bluxlabs.com',
      url: `${SITE}/contact/`,
    },
  ],
  sameAs: [
    'https://www.linkedin.com/company/blux-inc/',
    'https://x.com/BluxInc',
    'https://search.certifications.sba.gov/profile/SUR6V2YJJGW9/294Z3',
  ],
};

const productByRoute = new Map(products.map(product => [productUrl(product), product]));
const personByRoute = new Map(content.people.map(person => [personUrl(person), person]));
const statementByRoute = new Map(content.statements.map(statement => [statementUrl(statement), statement]));

function buildBreadcrumbList(route, routeInfo, canonical) {
  const items = [{ name: 'Home', item: `${SITE}/` }];

  if (route === '/') {
    // Home is the single root breadcrumb item.
  } else if (routeInfo.kind === 'product-detail') {
    items.push({ name: 'Products', item: `${SITE}/products/` });
    items.push({ name: routeInfo.title, item: canonical });
  } else if (routeInfo.kind === 'person-detail') {
    items.push({ name: 'Team', item: `${SITE}/team/` });
    items.push({ name: routeInfo.title, item: canonical });
  } else if (routeInfo.kind === 'statement-detail') {
    items.push({ name: 'Statements', item: `${SITE}/statements/` });
    items.push({ name: routeInfo.title, item: canonical });
  } else {
    items.push({ name: routeInfo.title || routeInfo.fullTitle, item: canonical });
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

function buildProductLd(product, canonical) {
  const image = product.media?.src ? `${SITE}${product.media.src}` : OG_IMAGE;
  const ld = {
    '@type': 'Product',
    '@id': `${canonical}#product`,
    name: product.name,
    description: `${product.summary} ${product.body}`.trim(),
    category: product.category,
    url: canonical,
    image,
    brand: {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Blux Labs',
    },
    manufacturer: {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Blux Inc.',
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Regulatory Classification',
        value: 'Research Use Only (RUO)',
      },
    ],
  };

  if (product.parent) {
    ld.isRelatedTo = {
      '@type': 'Product',
      name: product.parent,
    };
  }

  return ld;
}

function buildPersonLd(person, canonical) {
  const firstParagraph = String(person.bio || '')
    .split(/\n+/)
    .map(part => part.trim())
    .find(Boolean);
  const ld = {
    '@type': 'Person',
    '@id': `${canonical}#person`,
    name: person.name,
    jobTitle: person.role,
    description: firstParagraph || `${person.name} — ${person.role} at Blux Labs.`,
    url: canonical,
    worksFor: {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Blux Labs',
    },
  };

  if (person.portrait) {
    ld.image = `${SITE}${person.portrait}`;
  }

  return ld;
}

function buildStructuredData(route, routeInfo, canonical) {
  const graph = [ORGANIZATION_LD, buildBreadcrumbList(route, routeInfo, canonical)];

  const product = productByRoute.get(route);
  if (product) {
    graph.push(buildProductLd(product, canonical));
  }

  const person = personByRoute.get(route);
  if (person) {
    graph.push(buildPersonLd(person, canonical));
  }

  const statement = statementByRoute.get(route);
  if (statement) {
    graph.push({
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: statement.title,
      description: statement.intro,
      author: {
        '@type': 'Person',
        name: statement.author,
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${SITE}/#organization`,
        name: 'Blux Labs',
      },
      url: canonical,
      image: OG_IMAGE,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function resolveOgType(routeInfo) {
  if (routeInfo.kind === 'product-detail') return 'product';
  if (routeInfo.kind === 'person-detail') return 'profile';
  if (routeInfo.kind === 'statement-detail') return 'article';
  return 'website';
}

function buildHeadTags(route, title, description) {
  const canonical = `${SITE}${route}`;
  const routeInfo = resolveRoute(route);
  const ogType = resolveOgType(routeInfo);
  const jsonLd = buildStructuredData(route, routeInfo, canonical);

  return [
    `<link rel="canonical" href="${escape(canonical)}" />`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:site_name" content="Blux Labs" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${escape(canonical)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="${escape(OG_IMAGE_ALT)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(title)}" />`,
    `<meta name="twitter:description" content="${escape(description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${serializeJsonLd(jsonLd)}</script>`,
  ].join('\n');
}

const routes = getStaticRoutes();
const html = readFileSync('dist/client/index.html', 'utf8');

for (const [route, title, description] of routes) {
  const folder = `dist/client${route}`;
  mkdirSync(folder, { recursive: true });
  const headTags = buildHeadTags(route, title, description);
  writeFileSync(
    `${folder}index.html`,
    html
      .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
      .replace('</head>', `${headTags}\n</head>`)
  );
}

for (const [oldPath, newPath] of Object.entries(productAliases)) {
  const folder = `dist/client${oldPath}/`;
  mkdirSync(folder, { recursive: true });
  const target = `${newPath}/`;
  const redirectTitle = newPath.includes('miniscope') ? 'Miniscope V4 Evo | Blux Labs' : 'Witness System | Blux Labs';
  writeFileSync(
    `${folder}index.html`,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${redirectTitle}</title><link rel="canonical" href="${SITE}${target}"><meta http-equiv="refresh" content="0;url=${target}"></head><body><p>This product page has moved. <a href="${target}">Continue to the updated product page</a>.</p><script>location.replace(${JSON.stringify(target)}+location.search+location.hash)</script></body></html>`
  );
}

for (const [oldPath, newPath] of Object.entries(personAliases)) {
  const folder = `dist/client${oldPath}/`;
  mkdirSync(folder, { recursive: true });
  const target = `${newPath}/`;
  writeFileSync(
    `${folder}index.html`,
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hancheng Tong | Blux Labs</title><link rel="canonical" href="${SITE}${target}"><meta http-equiv="refresh" content="0;url=${target}"></head><body><p>Profile moved. <a href="${target}">Continue to Hancheng Tong’s profile</a>.</p><script>location.replace(${JSON.stringify(target)}+location.search+location.hash)</script></body></html>`
  );
}

writeFileSync(
  'dist/client/404.html',
  html
    .replace(/<title>.*?<\/title>/, '<title>Page not found | Blux Labs</title>')
    .replace('</head>', '<meta name="robots" content="noindex" />\n</head>')
);

mkdirSync('review', { recursive: true });
// Event pages are authored in public/ and copied intact by Vite.
for (const route of STANDALONE_ROUTES) {
  readFileSync(`dist/client${route}index.html`, 'utf8');
}

const allIndexedRoutes = [...routes.map(r => r[0]), ...STANDALONE_ROUTES];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allIndexedRoutes
  .map(r => `  <url><loc>${SITE}${r}</loc></url>`)
  .join('\n')}\n</urlset>\n`;
writeFileSync('dist/client/sitemap.xml', sitemapXml);
writeFileSync('dist/client/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

writeFileSync(
  'review/routes.json',
  JSON.stringify(
    [
      ...routes.map(r => r[0]),
      ...Object.keys(productAliases).map(p => `${p}/`),
      ...Object.keys(personAliases).map(p => `${p}/`),
      ...STANDALONE_ROUTES,
    ],
    null,
    2
  )
);
console.log(
  `Prepared ${routes.length} app pages, ${STANDALONE_ROUTES.length} standalone event pages, sitemap.xml and robots.txt.`
);

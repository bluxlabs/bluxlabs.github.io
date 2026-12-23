import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { getStaticRoutes, personAliases, productAliases, STANDALONE_ROUTES } from '../src/app/route-manifest.js';

const SITE = 'https://bluxlabs.com';
const escape = value =>
  value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const routes = getStaticRoutes();
const html = readFileSync('dist/client/index.html', 'utf8');

for (const [route, title, description] of routes) {
  const folder = `dist/client${route}`;
  mkdirSync(folder, { recursive: true });
  const canonical = `${SITE}${route}`;
  writeFileSync(
    `${folder}index.html`,
    html
      .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
      .replace(
        '</head>',
        `<link rel="canonical" href="${escape(canonical)}" />\n<meta name="description" content="${escape(description)}" />\n<meta property="og:title" content="${escape(title)}" />\n<meta property="og:description" content="${escape(description)}" />\n<meta property="og:url" content="${escape(canonical)}" />\n</head>`
      )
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

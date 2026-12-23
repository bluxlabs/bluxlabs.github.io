// Single source of truth for all site routes, metadata, aliases, and static HTML generation.
// Pure ES module (no JSX/CSS/import.meta.env) so both Node build scripts and the browser app share it.

import content from '../data/content.json' with { type: 'json' };
import { products, productAliases } from '../data/products.js';
import { personUrl, productUrl, statementUrl } from '../lib/slug.js';

export { productAliases };

export const LEGACY_HASH_SECTIONS = ['about', 'products', 'configure', 'team', 'statements', 'contact'];
export const STANDALONE_ROUTES = ['/events/', '/events/cns-2027/', '/events/neuroscience-2026/'];
export const personAliases = {
  '/team/even-li': '/team/hancheng-tong',
  '/team/chaozhi-li': '/team/hancheng-tong',
};

export const TOP_LEVEL_META = {
  '/': {
    kind: 'home',
    category: 'home',
    title: 'Instruments first. Then the interface.',
    fullTitle: 'Blux Labs',
    description: 'Instruments and software for studying brain activity and behavior.',
    breadcrumb: null,
  },
  '/about': {
    kind: 'about',
    category: 'about',
    title: 'About',
    fullTitle: 'About | Blux Labs',
    description: 'Explore about at Blux Labs.',
    breadcrumb: { category: 'About', title: null },
  },
  '/products': {
    kind: 'products-index',
    category: 'products',
    title: 'Products',
    fullTitle: 'Products | Blux Labs',
    description: 'Explore products at Blux Labs.',
    breadcrumb: { category: 'Products', title: null },
  },
  '/configure': {
    kind: 'configure',
    category: 'configure',
    title: 'Configure & Quote',
    fullTitle: 'Configure & Quote | Blux Labs',
    description: 'Configure Miniscope V4 Evo and MiniDAQ hardware, check compatibility, and generate a formal PDF quote.',
    breadcrumb: { category: 'Configure & Quote', title: null },
  },
  '/team': {
    kind: 'team-index',
    category: 'team',
    title: 'Team',
    fullTitle: 'Team | Blux Labs',
    description: 'Explore team at Blux Labs.',
    breadcrumb: { category: 'Team', title: null },
  },
  '/statements': {
    kind: 'statements-index',
    category: 'statements',
    title: 'Statements',
    fullTitle: 'Statements | Blux Labs',
    description: 'Explore statements at Blux Labs.',
    breadcrumb: { category: 'Statements', title: null },
  },
  '/contact': {
    kind: 'contact',
    category: 'contact',
    title: 'Contact',
    fullTitle: 'Contact | Blux Labs',
    description: 'Discuss your research with Blux Labs.',
    breadcrumb: { category: 'Contact', title: null },
  },
  '/legal/privacy': {
    kind: 'legal-privacy',
    category: 'legal',
    title: 'Privacy Policy',
    fullTitle: 'Privacy Policy | Blux Labs',
    description: 'Privacy policy for Blux Inc. covering research inquiries, quote requests, institutional purchase orders, and data handling.',
    breadcrumb: { category: 'Privacy Policy', title: null },
  },
  '/legal/terms': {
    kind: 'legal-terms',
    category: 'legal',
    title: 'Terms & RUO',
    fullTitle: 'Terms & RUO | Blux Labs',
    description: 'Terms of sale, limited warranty, return policy, institutional payment terms, and Research Use Only (RUO) disclaimer for Blux Inc. instruments.',
    breadcrumb: { category: 'Terms & RUO', title: null },
  },
};

export function normalizePath(rawPath = '/') {
  const clean = String(rawPath || '/').replace(/\/+$/, '') || '/';
  return productAliases[clean] || personAliases[clean] || clean;
}

export function resolveRoute(rawPath) {
  const path = normalizePath(rawPath);
  const top = TOP_LEVEL_META[path];
  if (top) {
    return { ...top, path, params: {} };
  }

  const withSlash = `${path}/`;
  const product = products.find(p => productUrl(p) === withSlash);
  if (product) {
    return {
      kind: 'product-detail',
      path,
      category: 'products',
      title: product.name,
      fullTitle: `${product.name} | Blux Labs`,
      description: product.summary,
      breadcrumb: null, // ProductDetailPage renders its own breadcrumb inside <article>
      params: { product },
    };
  }

  const person = content.people.find(p => personUrl(p) === withSlash);
  if (person) {
    return {
      kind: 'person-detail',
      path,
      category: 'team',
      title: person.name,
      fullTitle: `${person.name} | Blux Labs`,
      description: `${person.name} — ${person.role} at Blux Labs.`,
      breadcrumb: null,
      params: { person },
    };
  }

  const statement = content.statements.find(s => statementUrl(s) === withSlash);
  if (statement) {
    return {
      kind: 'statement-detail',
      path,
      category: 'statements',
      title: statement.title,
      fullTitle: `${statement.title} | Blux Labs`,
      description: `A personal perspective by ${statement.author}.`,
      breadcrumb: null,
      params: { statement },
    };
  }

  return {
    kind: 'not-found',
    path,
    category: path.split('/')[1] || 'home',
    title: 'Page not found',
    fullTitle: 'Page not found | Blux Labs',
    description: 'Page not found at Blux Labs.',
    breadcrumb: null,
    params: {},
  };
}

export function getStaticRoutes() {
  const topEntries = Object.entries(TOP_LEVEL_META).map(([path, meta]) => [
    path === '/' ? '/' : `${path}/`,
    meta.fullTitle,
    meta.description,
  ]);
  const productEntries = products.map(p => [productUrl(p), `${p.name} | Blux Labs`, p.summary]);
  const personEntries = content.people.map(p => [personUrl(p), `${p.name} | Blux Labs`, `${p.name} — ${p.role} at Blux Labs.`]);
  const statementEntries = content.statements.map(s => [statementUrl(s), `${s.title} | Blux Labs`, `A personal perspective by ${s.author}.`]);

  return [...topEntries, ...productEntries, ...personEntries, ...statementEntries];
}

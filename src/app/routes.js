// Route-level code splitting loaders.
// main.jsx pre-resolves the active page chunk before flushSync so every page gets
// minimal per-route JS/CSS bundles AND instant first paint for native @view-transition.

const loaders = {
  home: () => import('@/pages/HomePage.jsx').then(m => m.HomePage),
  about: () => import('@/pages/AboutPage.jsx').then(m => m.AboutPage),
  contact: () => import('@/pages/ContactPage.jsx').then(m => m.ContactPage),
  configure: () => import('@/pages/configurator/ConfiguratorPage.jsx').then(m => m.ConfiguratorPage),
  'products-index': () => import('@/pages/ProductsIndexPage.jsx').then(m => m.ProductsIndexPage),
  'product-detail': () => import('@/pages/ProductDetailPage.jsx').then(m => m.ProductDetailPage),
  'team-index': () => import('@/pages/TeamIndexPage.jsx').then(m => m.TeamIndexPage),
  'person-detail': () => import('@/pages/PersonDetailPage.jsx').then(m => m.PersonDetailPage),
  'statements-index': () => import('@/pages/StatementsIndexPage.jsx').then(m => m.StatementsIndexPage),
  'statement-detail': () => import('@/pages/StatementDetailPage.jsx').then(m => m.StatementDetailPage),
  'legal-privacy': () => import('@/pages/LegalPage.jsx').then(m => m.PrivacyPolicyPage),
  'legal-terms': () => import('@/pages/LegalPage.jsx').then(m => m.TermsAndRuoPage),
  'not-found': () => import('@/pages/NotFoundPage.jsx').then(m => m.NotFoundPage),
};

export async function loadRoutePage(route) {
  const loader = loaders[route.kind] || loaders['not-found'];
  return loader();
}

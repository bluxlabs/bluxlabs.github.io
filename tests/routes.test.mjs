import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getStaticRoutes,
  normalizePath,
  resolveRoute,
} from '../src/app/route-manifest.js';

test('single route manifest resolves top-level, product, alias, team, statement, and 404 routes', () => {
  assert.equal(resolveRoute('/').kind, 'home');
  assert.equal(resolveRoute('/configure/').kind, 'configure');
  assert.equal(resolveRoute('/about').kind, 'about');
  assert.equal(resolveRoute('/products/miniscope-v4-evo/').kind, 'product-detail');
  assert.equal(resolveRoute('/products/miniscope-v4-evo/').params.product.name, 'Miniscope V4 Evo');

  // Legacy product aliases normalize cleanly to updated routes
  assert.equal(normalizePath('/products/miniscope-v4/'), '/products/miniscope-v4-evo');
  assert.equal(normalizePath('/products/miniscope-v4evo/'), '/products/miniscope-v4-evo');
  assert.equal(normalizePath('/products/multi-cam-witness-system/'), '/products/witness-rig');
  assert.equal(resolveRoute('/products/experimental-digital-twin/').params.product.name, 'Witness Engine');

  assert.equal(resolveRoute('/team/sol-wang/').kind, 'person-detail');
  assert.equal(normalizePath('/team/even-li/'), '/team/hancheng-tong');
  assert.equal(resolveRoute('/team/hancheng-tong/').params.person.name, 'Hancheng Tong');
  assert.equal(resolveRoute('/statements/making-imagined-worlds-possible/').kind, 'statement-detail');
  assert.equal(resolveRoute('/legal/privacy/').kind, 'legal-privacy');
  assert.equal(resolveRoute('/legal/privacy').kind, 'legal-privacy');
  assert.equal(resolveRoute('/legal/terms/').kind, 'legal-terms');
  assert.equal(resolveRoute('/legal/terms').kind, 'legal-terms');
  assert.equal(resolveRoute('/does-not-exist').kind, 'not-found');
});

test('static route generator emits unique trailing-slash paths with titles and descriptions', () => {
  const routes = getStaticRoutes();
  const paths = routes.map(entry => entry[0]);
  assert.equal(new Set(paths).size, paths.length, 'every static route path must be unique');
  assert.ok(paths.includes('/'));
  assert.ok(paths.includes('/configure/'));
  assert.ok(paths.includes('/products/miniscope-v4-evo/'));
  assert.ok(paths.includes('/products/witness-system/'));
  assert.ok(paths.includes('/legal/privacy/'));
  assert.ok(paths.includes('/legal/terms/'));
  for (const [routePath, title, description] of routes) {
    assert.ok(routePath.endsWith('/'), `${routePath} must end with a trailing slash`);
    assert.ok(title.length > 0);
    assert.ok(description.length > 0);
  }
});

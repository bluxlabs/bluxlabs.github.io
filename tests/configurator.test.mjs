import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_CONFIG_STATE,
  ENGINEERING_DOWNLOADS,
  IN_THE_BOX,
  REQUIRED_NOT_INCLUDED,
  SHIPPING_ZONES,
  buildQuoteNumber,
  computeConfiguration,
  defaultAccessoriesFor,
  formatCurrency,
} from '../src/data/configurator-catalog.js';

test('default Miniscope V4 kit composes baseplate/holder SKU, pricing, and allows card checkout', () => {
  const result = computeConfiguration(DEFAULT_CONFIG_STATE);
  assert.equal(result.lines.length, 1);
  assert.equal(result.lines[0].sku, 'BX-MS-V4-B1-HS');
  assert.equal(result.subtotalUsd, 1650);
  assert.equal(result.shippingUsd, 35);
  assert.equal(result.canStripeCheckout, true);
  assert.equal(result.warnCount, 0);
  assert.ok(result.checks.some(c => c.code === 'KIT_COMPLETE'));
  assert.ok(result.checks.some(c => c.code === 'NIXOS_SOFTWARE'));
});

test('selecting GRIN lens and Witness Cube updates BOM and enforces quote-only checkout', () => {
  const result = computeConfiguration({
    ...DEFAULT_CONFIG_STATE,
    accessories: { ...DEFAULT_CONFIG_STATE.accessories, grin: 'grin5', coreg: 'witness' },
  });
  assert.equal(result.lines.length, 3);
  assert.ok(result.lines.some(l => l.sku === 'BX-MS-GRIN-5' && l.lineUsd === 145));
  assert.equal(result.hasQuoteOnly, true);
  assert.equal(result.canStripeCheckout, false);
  assert.equal(result.warnCount, 1);
  assert.ok(result.checks.some(c => c.code === 'QUOTE_ONLY_ITEM'));
});

test('standalone MiniDAQ warns when coaxial cable dropdown is set to none', () => {
  const result = computeConfiguration({
    ...DEFAULT_CONFIG_STATE,
    model: 'daq',
    accessories: { ...defaultAccessoriesFor('daq'), cable: 'none' },
  });
  assert.equal(result.lines[0].sku, 'BX-MS-DAQ');
  assert.equal(result.warnCount, 1);
  assert.ok(result.checks.some(c => c.code === 'DAQ_WITHOUT_COAX' && c.level === 'warn'));
  assert.equal(result.canStripeCheckout, true);
});

test('tax-exempt flag or high subtotal recommends zero-fee PO / Wire', () => {
  const highSubtotal = computeConfiguration({ ...DEFAULT_CONFIG_STATE, qty: 2 });
  assert.equal(highSubtotal.recommendPoWire, true);
  assert.ok(highSubtotal.checks.some(c => c.code === 'PO_WIRE_RECOMMENDED'));

  const taxExempt = computeConfiguration({ ...DEFAULT_CONFIG_STATE, taxExemptOrVat: true });
  assert.equal(taxExempt.recommendPoWire, true);
});

test('formatCurrency and buildQuoteNumber emit stable institutional strings', () => {
  assert.equal(formatCurrency(1650, 'USD'), '$1,650 USD');
  assert.equal(formatCurrency(1000, 'EUR'), '€920 EUR');
  assert.equal(formatCurrency(null, 'USD'), 'Custom Quote');
  assert.equal(buildQuoteNumber(new Date('2026-12-23T00:00:00Z'), 42), 'BLUX-Q-202612-0042');
});

test('shippingZone intl forces quoteOnly, disables card checkout, and emits customs/HS notice', () => {
  assert.equal(SHIPPING_ZONES.us.quoteOnly, false);
  assert.equal(SHIPPING_ZONES.intl.quoteOnly, true);

  const intlResult = computeConfiguration({
    ...DEFAULT_CONFIG_STATE,
    shippingZone: 'intl',
  });
  assert.equal(intlResult.quoteOnly, true);
  assert.equal(intlResult.hasQuoteOnly, true);
  assert.equal(intlResult.isInternational, true);
  assert.equal(intlResult.canStripeCheckout, false);
  assert.equal(intlResult.recommendPoWire, true);
  assert.equal(intlResult.shippingUsd, 0);
  assert.equal(intlResult.shippingZone.id, 'intl');
  const intlCheck = intlResult.checks.find(c => c.code === 'INTL_QUOTE_REQUIRED');
  assert.ok(intlCheck, 'expected INTL_QUOTE_REQUIRED compatibility check');
  assert.match(intlCheck.detail, /HS Code/i);
  assert.match(intlCheck.detail, /FOB Irvine, CA — Freight TBD/i);
});

test('IN_THE_BOX and REQUIRED_NOT_INCLUDED provide complete deliverables for kit and daq', () => {
  for (const modelId of ['kit', 'daq']) {
    const included = IN_THE_BOX[modelId];
    const required = REQUIRED_NOT_INCLUDED[modelId];
    assert.ok(Array.isArray(included) && included.length >= 4, `expected IN_THE_BOX.${modelId} items`);
    assert.ok(Array.isArray(required) && required.length >= 3, `expected REQUIRED_NOT_INCLUDED.${modelId} items`);
    for (const item of included) {
      assert.ok(item.code && item.title && item.detail, `incomplete IN_THE_BOX.${modelId} entry`);
    }
    for (const item of required) {
      assert.ok(item.code && item.title && item.detail, `incomplete REQUIRED_NOT_INCLUDED.${modelId} entry`);
    }
  }
});

test('ENGINEERING_DOWNLOADS covers technical docs and Signed Vendor W-9 onboarding packet', () => {
  assert.ok(Array.isArray(ENGINEERING_DOWNLOADS) && ENGINEERING_DOWNLOADS.length >= 5);
  const ids = new Set(ENGINEERING_DOWNLOADS.map(d => d.id));
  for (const expectedId of ['datasheet', 'step-cad', 'wiring-pinout', 'software-docs', 'vendor-w9']) {
    assert.ok(ids.has(expectedId), `missing ENGINEERING_DOWNLOADS entry: ${expectedId}`);
  }
  const w9 = ENGINEERING_DOWNLOADS.find(d => d.id === 'vendor-w9');
  assert.match(w9.title, /W-9/i);
  assert.match(w9.href, /^mailto:contact@bluxlabs\.com/);
  assert.ok(w9.status && w9.actionLabel);
  for (const doc of ENGINEERING_DOWNLOADS) {
    assert.ok(doc.title && doc.status && doc.href && doc.actionLabel);
  }
});

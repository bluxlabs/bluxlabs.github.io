import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_CONFIG_STATE,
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

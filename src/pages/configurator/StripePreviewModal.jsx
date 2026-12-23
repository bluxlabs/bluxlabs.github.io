import React from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { SHIPPING_REGIONS, formatCurrency } from '@/data/configurator-catalog.js';

export function StripePreviewModal({
  config,
  computed,
  onPatchConfig,
  onSwitchToQuote,
}) {
  return (
    <div className="cfg-po-panel">
      <p className="eyebrow">DIRECT CARD CHECKOUT · STRIPE HOSTED</p>
      <h3>Order Summary</h3>
      <p className="cfg-doc-lead">
        Standard hardware orders check out securely on Stripe’s PCI-compliant payment page with automatic US sales tax / EU VAT calculation.
      </p>

      <table className="cfg-bom-table cfg-modal-table">
        <tbody>
          {computed.lines.map(line => (
            <tr key={`${line.sku}-${line.name}`}>
              <td>
                <span className="cfg-mono cfg-bom-sku">{line.sku}</span>
                <span className="cfg-bom-name">{line.name}</span>
              </td>
              <td className="cfg-mono cfg-bom-qty">×{line.quantity}</td>
              <td className="cfg-mono cfg-bom-amt">{formatCurrency(line.lineUsd, config.currency)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cfg-form-grid">
        <label className="is-full">
          <span>Shipping Region (Flat-Rate Express)</span>
          <select value={config.region} onChange={e => onPatchConfig({ region: e.target.value })}>
            {SHIPPING_REGIONS.map(region => (
              <option key={region.id} value={region.id}>
                {region.label} — {formatCurrency(region.flatUsd, config.currency)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="cfg-totals">
        <div>
          <span>Hardware Subtotal</span>
          <strong className="cfg-mono">{formatCurrency(computed.subtotalUsd, config.currency)}</strong>
        </div>
        <div>
          <span>Express Shipping ({computed.shippingRegion.id})</span>
          <span className="cfg-mono">{formatCurrency(computed.shippingUsd, config.currency)}</span>
        </div>
        <div className="cfg-total-grand">
          <span>Estimated Total (Before Stripe Tax)</span>
          <strong className="cfg-mono">{formatCurrency(computed.estimatedTotalUsd, config.currency)}</strong>
        </div>
      </div>

      {config.taxExemptOrVat && (
        <div className="cfg-callout">
          <strong>Tax-Exempt / EU VAT Lab Notice</strong>
          <p>
            To apply institutional tax exemption or avoid card fees, switch to{' '}
            <button type="button" className="cfg-inline-link" onClick={onSwitchToQuote}>
              PDF Quote + PO / Wire
            </button>
            .
          </p>
        </div>
      )}

      <div className="cfg-quote-actions">
        <button type="button" className="cfg-btn-primary" disabled>
          <span>Continue to Stripe Checkout (Live after launch)</span>
        </button>
        <button type="button" className="cfg-btn-secondary" onClick={onSwitchToQuote}>
          <span>Use 0% Fee PDF Quote / PO</span>
          <ArrowIcon />
        </button>
      </div>
      <p className="cfg-doc-footnote">{computed.shippingRegion.taxNote}</p>
    </div>
  );
}

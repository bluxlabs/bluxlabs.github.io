import React, { useState } from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { SHIPPING_REGIONS, formatCurrency } from '@/data/configurator-catalog.js';
import { createStripeCheckout } from '@/lib/store-api.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function StripePreviewModal({
  config,
  buyer,
  setBuyer,
  issuedQuote = null,
  computed,
  onPatchConfig,
  onSwitchToQuote,
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sessionResult, setSessionResult] = useState(null);

  async function handleStartCheckout() {
    if (!EMAIL_RE.test(buyer?.email?.trim() || '')) {
      setError('Enter a valid email address to create a Stripe Checkout session.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const result = await createStripeCheckout({
        config,
        buyer,
        quoteNumber: issuedQuote?.quote?.quoteNumber || undefined,
      });
      setSessionResult(result);
      if (result.mode === 'live' && result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
      }
    } catch (err) {
      setError(err?.message || 'Unable to start card checkout.');
    } finally {
      setSubmitting(false);
    }
  }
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
        <label>
          <span>Receipt &amp; Order Email *</span>
          <input
            type="email"
            value={buyer?.email || ''}
            onChange={e => setBuyer?.(p => ({ ...p, email: e.target.value }))}
            placeholder="j.doe@university.edu"
          />
        </label>
        <label>
          <span>Shipping Region (Flat-Rate Express)</span>
          <select
            value={config.region}
            onChange={e =>
              onPatchConfig({
                region: e.target.value,
                shippingZone: e.target.value === 'US' ? 'us' : 'intl',
              })
            }
          >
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

      {error && <p className="cfg-error-msg">{error}</p>}

      {sessionResult && (
        <div className="cfg-po-confirmed" role="status">
          <span className="cfg-check-badge">
            STRIPE {String(sessionResult.mode || 'mock').toUpperCase()} SESSION CREATED
          </span>
          <h4>Order {sessionResult.order?.orderNumber} ready</h4>
          <p>
            Session <strong className="cfg-mono">{sessionResult.sessionId}</strong> created on the live server.
            {sessionResult.mode !== 'live'
              ? ' Stripe is currently in preview mock mode; switching STRIPE_MODE=live will redirect directly to Stripe Hosted Checkout.'
              : ''}
          </p>
        </div>
      )}

      <div className="cfg-quote-actions">
        <button type="button" className="cfg-btn-primary" disabled={submitting} onClick={handleStartCheckout}>
          <span>{submitting ? 'Creating Session…' : 'Continue to Stripe Checkout'}</span>
          <ArrowIcon />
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

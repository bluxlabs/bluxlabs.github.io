import React, { useState } from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { IN_THE_BOX, SHIPPING_REGIONS, formatCurrency } from '@/data/configurator-catalog.js';
import { issueFormalQuote } from '@/lib/store-api.js';

function formatDateIso(date) {
  return date.toISOString().slice(0, 10);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function QuoteModal({
  buyer,
  setBuyer,
  config,
  onPatchConfig,
  computed,
  quoteNumber,
  issueDate,
  validUntilDate,
  hasTaxExemptFile = false,
  issuedQuote = null,
  onQuoteIssued,
  onSwitchToPo,
}) {
  const [issuing, setIssuing] = useState(false);
  const [issueError, setIssueError] = useState('');
  const inBoxItems = IN_THE_BOX[config.model] || IN_THE_BOX.kit;
  const inBoxSummary = inBoxItems.map(item => item.title).join(' · ');
  const isTaxExempt = Boolean(config.taxExemptOrVat || buyer.taxId.trim() || hasTaxExemptFile);
  const incotermsText = computed.isInternational
    ? 'FOB Irvine, CA — Freight TBD'
    : 'FOB Irvine, CA — Standard FedEx / UPS';

  function handleRegionChange(nextRegion) {
    onPatchConfig({
      region: nextRegion,
      shippingZone: nextRegion === 'US' ? 'us' : 'intl',
    });
  }

  async function handleGenerateOfficialPdf() {
    if (!buyer.institution.trim()) {
      setIssueError('Enter your institution or laboratory name.');
      return;
    }
    if (buyer.piName.trim().length < 2) {
      setIssueError('Enter the PI or buyer name (at least 2 characters).');
      return;
    }
    if (!EMAIL_RE.test(buyer.email.trim())) {
      setIssueError('Enter a valid institutional email address.');
      return;
    }

    setIssuing(true);
    setIssueError('');
    try {
      const result = await issueFormalQuote({ config, buyer, hasTaxExemptFile });
      onQuoteIssued?.(result);
      if (result.resolvedPdfUrl) {
        window.open(result.resolvedPdfUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (err) {
      setIssueError(err?.message || 'Unable to generate PDF quote right now.');
    } finally {
      setIssuing(false);
    }
  }

  return (
    <div className="cfg-quote-layout">
      <div className="cfg-quote-form">
        <p className="eyebrow">INSTITUTIONAL DETAILS</p>
        <div className="cfg-form-grid">
          <label>
            <span>Institution / Lab *</span>
            <input
              type="text"
              value={buyer.institution}
              onChange={e => setBuyer(p => ({ ...p, institution: e.target.value }))}
              placeholder="University / Research Institute"
            />
          </label>
          <label>
            <span>PI or Buyer Name *</span>
            <input
              type="text"
              value={buyer.piName}
              onChange={e => setBuyer(p => ({ ...p, piName: e.target.value }))}
              placeholder="Dr. Jane Doe"
            />
          </label>
          <label>
            <span>Institutional Email *</span>
            <input
              type="email"
              value={buyer.email}
              onChange={e => setBuyer(p => ({ ...p, email: e.target.value }))}
              placeholder="j.doe@university.edu"
            />
          </label>
          <label>
            <span>US Tax-Exempt / EU VAT ID</span>
            <input
              type="text"
              value={buyer.taxId}
              onChange={e => setBuyer(p => ({ ...p, taxId: e.target.value }))}
              placeholder="Optional"
            />
          </label>
          <label>
            <span>Destination Region</span>
            <select value={computed.shippingRegion.id} onChange={e => handleRegionChange(e.target.value)}>
              {SHIPPING_REGIONS.map(r => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>City &amp; Postal</span>
            <input
              type="text"
              value={buyer.cityPostal}
              onChange={e => setBuyer(p => ({ ...p, cityPostal: e.target.value }))}
              placeholder="Irvine, CA 92697"
            />
          </label>
          <label className="is-full">
            <span>Preferred Settlement</span>
            <select value={buyer.paymentPref} onChange={e => setBuyer(p => ({ ...p, paymentPref: e.target.value }))}>
              <option value="po_net30">Institutional PO (0% fee · Net 30 subject to verification)</option>
              <option value="wire">Bank Wire Transfer (0% fee)</option>
              <option value="stripe">Credit Card (Stripe)</option>
            </select>
          </label>
          <label className="is-full">
            <span>Notes (Grant / Experimental Requirements)</span>
            <textarea
              rows="2"
              value={buyer.notes}
              onChange={e => setBuyer(p => ({ ...p, notes: e.target.value }))}
              placeholder="Optional grant code or setup notes..."
            />
          </label>
        </div>

        {issueError && <p className="cfg-error-msg">{issueError}</p>}

        {issuedQuote?.quote && (
          <div className="cfg-issued-banner" role="status">
            <div className="cfg-issued-head">
              <span className="cfg-check-badge">
                OFFICIAL QUOTE ISSUED · {issuedQuote.pdfRenderer === 'typst' ? 'TYPST A4 PDF' : 'PDF READY'}
              </span>
              <strong className="cfg-mono">{issuedQuote.quote.quoteNumber}</strong>
            </div>
            <p>
              Server-verified A4 quotation generated.
              {issuedQuote.pdfSha256 ? ` SHA-256: ${issuedQuote.pdfSha256.slice(0, 12)}…` : ''}
            </p>
            <div className="cfg-issued-links">
              <a
                href={issuedQuote.resolvedPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cfg-btn-primary"
              >
                <span>Open / Download Official PDF</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        )}

        <div className="cfg-quote-actions">
          <button
            type="button"
            className="cfg-btn-primary"
            disabled={issuing}
            onClick={handleGenerateOfficialPdf}
          >
            <span>{issuing ? 'Generating Official PDF…' : issuedQuote ? 'Re-issue Official PDF' : 'Generate Official PDF'}</span>
            <ArrowIcon />
          </button>
          <button type="button" className="cfg-btn-secondary" onClick={onSwitchToPo}>
            <span>Upload Signed PO (0% Fee)</span>
            <ArrowIcon />
          </button>
          <button type="button" className="cfg-btn-ghost" onClick={() => window.print()}>
            <span>Print Preview</span>
          </button>
        </div>
      </div>

      <div className="cfg-pdf-preview-wrap">
        <section className="cfg-pdf-sheet" id="blux-formal-quote-sheet" aria-label="Formal PDF Quote Preview">
          <div className="pdf-head">
            <div className="pdf-brand">
              <img src="/assets/logo.svg" alt="Blux Inc." />
              <div>
                <strong>Blux Inc.</strong>
                <span>bluxlabs.com · sales@bluxlabs.com</span>
                <span>[Registered Address &amp; EIN — pending CFO F-01]</span>
              </div>
            </div>
            <div className="pdf-meta">
              <span className="pdf-tag">
                {issuedQuote?.quote ? 'FORMAL QUOTATION · SERVER ISSUED' : 'FORMAL QUOTATION · PREVIEW'}
              </span>
              <dl>
                <div>
                  <dt>Quote #</dt>
                  <dd className="cfg-mono">{quoteNumber}</dd>
                </div>
                <div>
                  <dt>Issued</dt>
                  <dd className="cfg-mono">{formatDateIso(issueDate)}</dd>
                </div>
                <div>
                  <dt>Valid Until</dt>
                  <dd className="cfg-mono">{formatDateIso(validUntilDate)} (30d)</dd>
                </div>
                <div>
                  <dt>Currency</dt>
                  <dd className="cfg-mono">{config.currency}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="pdf-billto">
            <div>
              <span className="pdf-kicker">PREPARED FOR</span>
              <strong>{buyer.institution || 'Institution / Laboratory Name'}</strong>
              <p>{buyer.piName || 'Principal Investigator / Buyer'}</p>
              <p>{buyer.email || 'institutional-email@university.edu'}</p>
              <p>
                {buyer.cityPostal || 'City, Postal'} · {computed.shippingRegion.label}
              </p>
              {buyer.taxId && <p className="cfg-mono">Tax-Exempt / VAT ID: {buyer.taxId}</p>}
            </div>
            <div>
              <span className="pdf-kicker">TERMS &amp; FULFILLMENT</span>
              <p>
                <strong>Method:</strong>{' '}
                {buyer.paymentPref === 'po_net30'
                  ? 'Institutional PO / Wire (0% fee)'
                  : buyer.paymentPref === 'wire'
                    ? 'Bank Wire Transfer (0% fee)'
                    : 'Stripe Card Checkout'}
              </p>
              <p>
                <strong>Shipping &amp; Incoterms:</strong> {computed.shippingRegion.label} ({incotermsText})
              </p>
              <p>
                <strong>Tax Status:</strong>{' '}
                <span className={`pdf-tax-badge ${isTaxExempt ? 'is-exempt' : ''}`}>
                  {isTaxExempt
                    ? buyer.taxId.trim()
                      ? `Tax-Exempt / VAT (${buyer.taxId.trim()})`
                      : hasTaxExemptFile
                        ? 'Tax-Exempt (Certificate Attached)'
                        : 'Tax-Exempt / EU VAT Lab (Pending Cert)'
                    : 'Standard (Sales Tax / Import Duties Excluded)'}
                </span>
              </p>
              <p>
                <strong>W-9 &amp; Wire:</strong> Issued with formal invoice upon PO verification.
              </p>
              <p>
                <strong>Warranty:</strong> 12-month limited hardware warranty.
              </p>
            </div>
          </div>

          <table className="pdf-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Description</th>
                <th>Qty</th>
                <th>Unit</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {computed.lines.map(line => (
                <tr key={`${line.sku}-${line.name}`}>
                  <td className="cfg-mono">{line.sku}</td>
                  <td>
                    <strong>{line.name}</strong>
                    <small>{line.variantLabel}</small>
                  </td>
                  <td className="cfg-mono">{line.quantity}</td>
                  <td className="cfg-mono">{formatCurrency(line.unitUsd, config.currency)}</td>
                  <td className="cfg-mono">{formatCurrency(line.lineUsd, config.currency)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pdf-box-summary">
            <span className="pdf-kicker">IN THE BOX ({computed.model.pillLabel.toUpperCase()})</span>
            <p>{inBoxSummary}</p>
          </div>

          <div className="pdf-totals">
            <div>
              <span>Hardware Subtotal</span>
              <strong className="cfg-mono">
                {formatCurrency(computed.subtotalUsd, config.currency)}
                {computed.hasQuoteOnlyItem ? ' + Custom' : ''}
              </strong>
            </div>
            <div>
              <span>
                {computed.isInternational
                  ? `International Shipping (${computed.shippingRegion.id})`
                  : `Est. Express Shipping (${computed.shippingRegion.id})`}
              </span>
              <span className="cfg-mono">
                {computed.isInternational
                  ? 'FOB Irvine, CA — Freight TBD'
                  : computed.hasQuoteOnly
                    ? 'TBD on Invoice'
                    : formatCurrency(computed.shippingUsd, config.currency)}
              </span>
            </div>
            <div className="pdf-grand">
              <span>Total Estimate (Excl. Tax / Duties)</span>
              <strong className="cfg-mono">
                {computed.hasQuoteOnlyItem
                  ? 'Custom Review'
                  : computed.isInternational
                    ? `${formatCurrency(computed.subtotalUsd, config.currency)} + Freight`
                    : formatCurrency(computed.estimatedTotalUsd, config.currency)}
              </strong>
            </div>
          </div>

          {buyer.notes && (
            <div className="pdf-notes">
              <span className="pdf-kicker">NOTES</span>
              <p>{buyer.notes}</p>
            </div>
          )}

          <div className="pdf-footer">
            <p className="pdf-ruo-line">
              <strong>RESEARCH USE ONLY (RUO):</strong> Intended strictly for academic and laboratory research. Not for clinical, diagnostic, or human/veterinary medical use.
            </p>
            <p>
              Prototype estimate only — final prices, HS Code classification, and freight are confirmed upon formal invoice. Excludes local sales tax, VAT, and destination import customs duties. Based on the open-source Miniscope V4 design by the Aharoni Lab, UCLA (GPL-3.0).
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

import React from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export function PoUploadModal({ quoteNumber, poForm, setPoForm, onBackToQuote }) {
  function handlePoFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['application/pdf', 'image/png', 'image/jpeg'];
    if (!allowed.includes(file.type)) {
      setPoForm(prev => ({ ...prev, fileName: '', fileSize: 0, fileError: 'Only PDF, PNG, or JPG files are accepted for Purchase Orders.' }));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setPoForm(prev => ({ ...prev, fileName: '', fileSize: 0, fileError: 'Purchase Order file exceeds the 10 MB security limit.' }));
      return;
    }
    setPoForm(prev => ({
      ...prev,
      fileName: file.name,
      fileSize: file.size,
      fileError: '',
      submitted: false,
    }));
  }

  function handleTaxExemptFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['application/pdf', 'image/png'];
    if (!allowed.includes(file.type)) {
      setPoForm(prev => ({
        ...prev,
        taxExemptFileName: '',
        taxExemptFileSize: 0,
        taxExemptFileError: 'Tax-Exempt Certificate must be a PDF or PNG file.',
      }));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setPoForm(prev => ({
        ...prev,
        taxExemptFileName: '',
        taxExemptFileSize: 0,
        taxExemptFileError: 'Tax-Exempt Certificate exceeds the 10 MB security limit.',
      }));
      return;
    }
    setPoForm(prev => ({
      ...prev,
      taxExemptFileName: file.name,
      taxExemptFileSize: file.size,
      taxExemptFileError: '',
      submitted: false,
    }));
  }

  function clearTaxExemptFile() {
    setPoForm(prev => ({
      ...prev,
      taxExemptFileName: '',
      taxExemptFileSize: 0,
      taxExemptFileError: '',
      submitted: false,
    }));
  }

  function handlePoSubmit(e) {
    e.preventDefault();
    if (!poForm.poNumber.trim() || !poForm.fileName) {
      setPoForm(prev => ({
        ...prev,
        fileError: !poForm.poNumber.trim()
          ? 'Enter your institutional PO number.'
          : 'Attach a signed PO PDF or scan (≤ 10 MB).',
      }));
      return;
    }
    setPoForm(prev => ({ ...prev, fileError: '', taxExemptFileError: '', submitted: true }));
  }

  return (
    <form className="cfg-po-panel" onSubmit={handlePoSubmit}>
      <div className="cfg-po-status-rail">
        <span className="is-done">01 QUOTE_ISSUED ({quoteNumber})</span>
        <span className={poForm.submitted ? 'is-done' : 'is-current'}>02 PO_UPLOADED</span>
        <span>03 ORDER_CONFIRMED &amp; INVOICE</span>
        <span>04 SHIPPED &amp; SN CLAIM</span>
      </div>

      <h3>Submit University Purchase Order (0% Platform Fee)</h3>
      <p className="cfg-doc-lead">
        Upload your institution’s approved PO PDF referencing quote <code className="cfg-mono">{quoteNumber}</code>. Orders enter{' '}
        <code>PO_UPLOADED</code> for manual finance review before formal invoice &amp; wire details are dispatched.
      </p>

      <div className="cfg-vendor-callout" role="note">
        <strong>University Vendor Onboarding &amp; W-9</strong>
        <p>
          Need Blux Inc.’s Signed W-9 or banking letter for vendor onboarding? Request via{' '}
          <a href="mailto:contact@bluxlabs.com?subject=Signed%20W-9%20%26%20Vendor%20Onboarding%20Request">
            contact@bluxlabs.com
          </a>
          .
        </p>
      </div>

      <div className="cfg-form-grid">
        <label>
          <span>Linked Quote Number</span>
          <input type="text" value={quoteNumber} readOnly className="cfg-mono" />
        </label>
        <label>
          <span>Institutional PO Number *</span>
          <input
            type="text"
            value={poForm.poNumber}
            onChange={e => setPoForm(p => ({ ...p, poNumber: e.target.value, submitted: false }))}
            placeholder="e.g. UCI-PO-2026-88412"
          />
        </label>
        <label className="is-full cfg-upload-slot">
          <span>Attach Signed University PO Document (PDF / PNG / JPG, ≤ 10 MB) *</span>
          <input type="file" accept=".pdf,image/png,image/jpeg" onChange={handlePoFileChange} />
        </label>
        <label className="is-full cfg-upload-slot is-optional">
          <span>Tax-Exempt Certificate (Optional PDF / PNG, ≤ 10 MB)</span>
          <input type="file" accept=".pdf,image/png" onChange={handleTaxExemptFileChange} />
          <small className="cfg-upload-hint">
            For US universities &amp; non-profit research institutes: attach your state sales tax exemption certificate to waive sales tax on invoicing.
          </small>
        </label>
      </div>

      {poForm.fileName && (
        <p className="cfg-file-chip">
          PO Document: <strong className="cfg-mono">{poForm.fileName}</strong> ({Math.max(1, Math.round(poForm.fileSize / 1024))} KB) · Encrypted private intake
        </p>
      )}
      {poForm.taxExemptFileName && (
        <div className="cfg-file-chip-row">
          <p className="cfg-file-chip">
            Tax-Exempt Cert: <strong className="cfg-mono">{poForm.taxExemptFileName}</strong> ({Math.max(1, Math.round(poForm.taxExemptFileSize / 1024))} KB)
          </p>
          <button type="button" className="cfg-file-clear" onClick={clearTaxExemptFile}>
            Remove
          </button>
        </div>
      )}
      {poForm.fileError && <p className="cfg-error-msg">{poForm.fileError}</p>}
      {poForm.taxExemptFileError && <p className="cfg-error-msg">{poForm.taxExemptFileError}</p>}

      {poForm.submitted ? (
        <div className="cfg-po-confirmed" role="status">
          <span className="cfg-check-badge">PROTOTYPE SIMULATED · PO_UPLOADED</span>
          <h4>Purchase Order queued for finance verification</h4>
          <p>
            PO <strong className="cfg-mono">{poForm.poNumber}</strong> linked to <strong className="cfg-mono">{quoteNumber}</strong>
            {poForm.taxExemptFileName ? ` with Tax-Exempt Certificate (${poForm.taxExemptFileName})` : ''}. In production, Blux Finance verifies institutional documents, reserves inventory, and issues your formal Net 30 / Wire invoice.
          </p>
        </div>
      ) : (
        <div className="cfg-quote-actions">
          <button type="submit" className="cfg-btn-primary">
            <span>Submit Institutional PO (Preview)</span>
            <ArrowIcon />
          </button>
          <button type="button" className="cfg-btn-ghost" onClick={onBackToQuote}>
            ← Back to PDF Quote
          </button>
        </div>
      )}
    </form>
  );
}

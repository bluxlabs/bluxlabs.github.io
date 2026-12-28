import React from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { issueFormalQuote, submitInstitutionalPo } from '@/lib/store-api.js';

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function PoUploadModal({
  quoteNumber,
  issuedQuote = null,
  onQuoteIssued,
  config,
  buyer,
  poForm,
  setPoForm,
  onBackToQuote,
}) {
  function handlePoFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['application/pdf', 'image/png', 'image/jpeg'];
    if (!allowed.includes(file.type)) {
      setPoForm(prev => ({ ...prev, poFile: null, fileName: '', fileSize: 0, fileError: 'Only PDF, PNG, or JPG files are accepted for Purchase Orders.' }));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setPoForm(prev => ({ ...prev, poFile: null, fileName: '', fileSize: 0, fileError: 'Purchase Order file exceeds the 10 MB security limit.' }));
      return;
    }
    setPoForm(prev => ({
      ...prev,
      poFile: file,
      fileName: file.name,
      fileSize: file.size,
      fileError: '',
      submitError: '',
      submitted: false,
      orderResult: null,
    }));
  }

  function handleTaxExemptFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['application/pdf', 'image/png'];
    if (!allowed.includes(file.type)) {
      setPoForm(prev => ({
        ...prev,
        taxExemptFile: null,
        taxExemptFileName: '',
        taxExemptFileSize: 0,
        taxExemptFileError: 'Tax-Exempt Certificate must be a PDF or PNG file.',
      }));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setPoForm(prev => ({
        ...prev,
        taxExemptFile: null,
        taxExemptFileName: '',
        taxExemptFileSize: 0,
        taxExemptFileError: 'Tax-Exempt Certificate exceeds the 10 MB security limit.',
      }));
      return;
    }
    setPoForm(prev => ({
      ...prev,
      taxExemptFile: file,
      taxExemptFileName: file.name,
      taxExemptFileSize: file.size,
      taxExemptFileError: '',
      submitError: '',
      submitted: false,
      orderResult: null,
    }));
  }

  function clearTaxExemptFile() {
    setPoForm(prev => ({
      ...prev,
      taxExemptFile: null,
      taxExemptFileName: '',
      taxExemptFileSize: 0,
      taxExemptFileError: '',
      submitted: false,
      orderResult: null,
    }));
  }

  async function handlePoSubmit(e) {
    e.preventDefault();
    if (!poForm.poNumber.trim() || !poForm.poFile) {
      setPoForm(prev => ({
        ...prev,
        fileError: !poForm.poNumber.trim()
          ? 'Enter your institutional PO number.'
          : 'Attach a signed PO PDF or scan (≤ 10 MB).',
      }));
      return;
    }

    setPoForm(prev => ({ ...prev, submitting: true, fileError: '', taxExemptFileError: '', submitError: '' }));
    try {
      let targetQuoteNumber = issuedQuote?.quote?.quoteNumber || '';
      if (!targetQuoteNumber) {
        if (!buyer?.institution?.trim() || (buyer?.piName?.trim() || '').length < 2 || !EMAIL_RE.test(buyer?.email?.trim() || '')) {
          setPoForm(prev => ({
            ...prev,
            submitting: false,
            submitError: 'Please fill in Institution, PI/Buyer Name, and Institutional Email in Step 01 (Formal PDF Quote) first so your PO links to an official quote number.',
          }));
          return;
        }
        const freshQuote = await issueFormalQuote({
          config,
          buyer,
          hasTaxExemptFile: Boolean(poForm.taxExemptFile),
        });
        onQuoteIssued?.(freshQuote);
        targetQuoteNumber = freshQuote.quote.quoteNumber;
      }

      const result = await submitInstitutionalPo({
        quoteNumber: targetQuoteNumber,
        poNumber: poForm.poNumber,
        institution: buyer.institution,
        buyerEmail: buyer.email,
        buyerName: buyer.piName,
        notes: buyer.notes,
        poFile: poForm.poFile,
        taxExemptFile: poForm.taxExemptFile,
      });

      setPoForm(prev => ({
        ...prev,
        submitting: false,
        submitted: true,
        submitError: '',
        orderResult: result,
      }));
    } catch (err) {
      setPoForm(prev => ({
        ...prev,
        submitting: false,
        submitError: err?.message || 'Unable to submit Purchase Order.',
      }));
    }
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
      {poForm.submitError && <p className="cfg-error-msg">{poForm.submitError}</p>}

      {poForm.submitted && poForm.orderResult ? (
        <div className="cfg-po-confirmed" role="status">
          <span className="cfg-check-badge">
            PO RECEIVED · {poForm.orderResult.order?.orderNumber}
          </span>
          <h4>Purchase Order queued for finance verification</h4>
          <p>
            Order <strong className="cfg-mono">{poForm.orderResult.order?.orderNumber}</strong> · PO{' '}
            <strong className="cfg-mono">{poForm.poNumber}</strong> linked to{' '}
            <strong className="cfg-mono">{poForm.orderResult.order?.quoteNumber || quoteNumber}</strong>
            {poForm.orderResult.poSubmission?.poFile?.sha256
              ? ` (SHA-256: ${poForm.orderResult.poSubmission.poFile.sha256.slice(0, 12)}…)`
              : ''}
            . Blux Finance will verify your documents, reserve inventory, and issue your formal Net 30 / Wire invoice.
          </p>
        </div>
      ) : (
        <div className="cfg-quote-actions">
          <button type="submit" className="cfg-btn-primary" disabled={poForm.submitting}>
            <span>{poForm.submitting ? 'Uploading PO…' : 'Submit Institutional PO (0% Fee)'}</span>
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

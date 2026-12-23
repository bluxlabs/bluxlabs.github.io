import React from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';

export function PoUploadModal({ quoteNumber, poForm, setPoForm, onBackToQuote }) {
  function handlePoFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['application/pdf', 'image/png', 'image/jpeg'];
    if (!allowed.includes(file.type)) {
      setPoForm(prev => ({ ...prev, fileName: '', fileSize: 0, fileError: 'Only PDF, PNG, or JPG files are accepted.' }));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setPoForm(prev => ({ ...prev, fileName: '', fileSize: 0, fileError: 'File exceeds the 10 MB security limit.' }));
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
    setPoForm(prev => ({ ...prev, fileError: '', submitted: true }));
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
        <label className="is-full">
          <span>Attach Signed PO Document (PDF / PNG / JPG, ≤ 10 MB) *</span>
          <input type="file" accept=".pdf,image/png,image/jpeg" onChange={handlePoFileChange} />
        </label>
      </div>

      {poForm.fileName && (
        <p className="cfg-file-chip">
          Selected: <strong className="cfg-mono">{poForm.fileName}</strong> ({Math.max(1, Math.round(poForm.fileSize / 1024))} KB) · Private encrypted storage on upload
        </p>
      )}
      {poForm.fileError && <p className="cfg-error-msg">{poForm.fileError}</p>}

      {poForm.submitted ? (
        <div className="cfg-po-confirmed" role="status">
          <span className="cfg-check-badge">PROTOTYPE SIMULATED · PO_UPLOADED</span>
          <h4>Purchase Order queued for verification</h4>
          <p>
            PO <strong className="cfg-mono">{poForm.poNumber}</strong> linked to <strong className="cfg-mono">{quoteNumber}</strong>. In production,{' '}
            <code>POST /v1/orders/po</code> stores the file on the private NixOS volume, notifies finance, and keeps stock reserved until formal invoice confirmation.
          </p>
        </div>
      ) : (
        <div className="cfg-quote-actions">
          <button type="submit" className="cfg-btn-primary">
            <span>Simulate PO Submission (POST /v1/orders/po)</span>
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

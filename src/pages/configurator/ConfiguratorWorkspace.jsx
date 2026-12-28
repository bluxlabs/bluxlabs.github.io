import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { DocsPanel } from '@/pages/configurator/DocsPanel.jsx';
import { ConfigBuilder } from '@/pages/configurator/ConfigBuilder.jsx';
import {
  DEFAULT_CONFIG_STATE,
  SHIPPING_ZONES,
  buildQuoteNumber,
  computeConfiguration,
  defaultAccessoriesFor,
  formatCurrency,
} from '@/data/configurator-catalog.js';
import { STORE_API_BASE, checkStoreHealth } from '@/lib/store-api.js';
import '@/styles/pages/configurator.css';

const QuoteModal = lazy(() => import('@/pages/configurator/QuoteModal.jsx').then(m => ({ default: m.QuoteModal })));
const PoUploadModal = lazy(() => import('@/pages/configurator/PoUploadModal.jsx').then(m => ({ default: m.PoUploadModal })));
const StripePreviewModal = lazy(() =>
  import('@/pages/configurator/StripePreviewModal.jsx').then(m => ({ default: m.StripePreviewModal }))
);

const GALLERY_PHOTOS = [
  {
    id: 'hero',
    label: 'Miniscope V4 Evo',
    src: '/assets/products/miniscope-v4-photo.jpg',
    alt: 'Photograph of the assembled Blux Miniscope V4 Evo headstage.',
    caption: 'Miniscope V4 Evo headstage — real hardware photograph.',
    lightBg: true,
  },
  {
    id: 'kit',
    label: 'Kit & MiniDAQ',
    src: '/assets/products/miniscope-v4-kit-photo.jpg',
    alt: 'Photograph of MiniDAQ USB card, coaxial tether, and Miniscope V4 Evo headstage.',
    caption: 'Miniscope V4 Evo headstage with MiniDAQ USB card and Ø0.3 mm coaxial tether.',
    lightBg: true,
  },
  {
    id: 'detail',
    label: 'U.FL Detail',
    src: '/assets/products/miniscope-v4-detail-photo.jpg',
    alt: 'Close-up photograph of the Miniscope V4 rigid-flex PCB and U.FL coaxial connector.',
    caption: 'Solder-free U.FL coaxial interface and rigid-flex electronics.',
    lightBg: true,
  },
  {
    id: 'witness',
    label: 'Witness Rig',
    src: '/assets/products/witness/rig-commercial.jpg',
    alt: 'Commercial render of Witness Rig for optional behavioral co-recording.',
    caption: 'Optional Witness Cube co-recording rig (commercial render).',
    lightBg: true,
  },
];

function initialConfigFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const modelParam = params.get('model') === 'daq' ? 'daq' : 'kit';
  const accessories = defaultAccessoriesFor(modelParam);
  if (params.get('addon') === 'witness') accessories.coreg = 'witness';
  return { ...DEFAULT_CONFIG_STATE, model: modelParam, accessories };
}

export function ConfiguratorWorkspace() {
  const [config, setConfig] = useState(initialConfigFromUrl);
  const [photoId, setPhotoId] = useState(() => (new URLSearchParams(window.location.search).get('model') === 'daq' ? 'kit' : 'hero'));
  const [modalMode, setModalMode] = useState(null); // null | 'quote' | 'po' | 'stripe'

  const [buyer, setBuyer] = useState({
    institution: 'UC Irvine — Cognitive Neuroscience Lab',
    piName: '',
    email: '',
    cityPostal: 'Irvine, CA 92697',
    taxId: '',
    paymentPref: 'po_net30',
    notes: '',
  });

  const [poForm, setPoForm] = useState({
    poNumber: '',
    poFile: null,
    fileName: '',
    fileSize: 0,
    fileError: '',
    taxExemptFile: null,
    taxExemptFileName: '',
    taxExemptFileSize: 0,
    taxExemptFileError: '',
    submitted: false,
    submitting: false,
    submitError: '',
    orderResult: null,
  });

  const [apiHealth, setApiHealth] = useState(null);
  const [issuedQuote, setIssuedQuote] = useState(null);

  const dialogRef = useRef(null);
  const quoteSeedRef = useRef(Math.floor(1000 + Math.random() * 9000));
  const issueDate = useMemo(() => new Date(), []);
  const validUntilDate = useMemo(() => new Date(issueDate.getTime() + 30 * 86400000), [issueDate]);
  const draftQuoteNumber = useMemo(() => buildQuoteNumber(issueDate, quoteSeedRef.current), [issueDate]);
  const activeQuoteNumber = issuedQuote?.quote?.quoteNumber || draftQuoteNumber;
  const computed = useMemo(() => computeConfiguration(config), [config]);
  const activePhoto = GALLERY_PHOTOS.find(p => p.id === photoId) || GALLERY_PHOTOS[0];

  useEffect(() => {
    const controller = new AbortController();
    checkStoreHealth(controller.signal)
      .then(data => setApiHealth({ ok: true, ...data }))
      .catch(() => setApiHealth({ ok: false }));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    setIssuedQuote(null);
  }, [config]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalMode) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [modalMode]);

  function closeModal() {
    setModalMode(null);
  }

  function patchConfig(patch) {
    setConfig(prev => ({ ...prev, ...patch }));
  }

  function selectModel(nextModel) {
    setConfig(prev => ({
      ...prev,
      model: nextModel,
      accessories: defaultAccessoriesFor(nextModel),
    }));
    setPhotoId(nextModel === 'daq' ? 'kit' : 'hero');
  }

  function selectAccessory(groupId, optionId) {
    setConfig(prev => ({
      ...prev,
      accessories: { ...prev.accessories, [groupId]: optionId },
    }));
    if (groupId === 'coreg' && optionId === 'witness') setPhotoId('witness');
  }

  function selectShippingZone(zoneId) {
    setConfig(prev => ({
      ...prev,
      shippingZone: zoneId,
      region: zoneId === 'us' ? 'US' : prev.region === 'US' ? 'EU' : prev.region,
    }));
  }

  return (
    <article className="detail-page cfg-page">
      <div className="cfg-subtle-notice" role="status">
        <span>Internal preview</span>
        <span>·</span>
        <span>Displayed figures are estimates pending official Blux price list</span>
        {apiHealth && (
          <>
            <span>·</span>
            <span className={`cfg-api-pill ${apiHealth.ok ? 'is-live' : 'is-offline'}`}>
              {apiHealth.ok
                ? `Live API (${STORE_API_BASE.replace(/^https?:\/\//, '')}${apiHealth.typstAvailable ? ' · Typst PDF' : ''})`
                : 'API offline — local preview mode'}
            </span>
          </>
        )}
      </div>

      {/* ABOVE-THE-FOLD 2-COLUMN SHOP SPLIT (Basler layout) */}
      <div className="cfg-shop-grid">
        <div className="cfg-gallery-col">
          <figure className={`cfg-main-photo ${activePhoto.lightBg ? 'is-light' : ''}`}>
            <img src={activePhoto.src} alt={activePhoto.alt} decoding="async" />
            <figcaption>{activePhoto.caption}</figcaption>
          </figure>
          <div className="cfg-thumb-grid" role="tablist" aria-label="Product photographs">
            {GALLERY_PHOTOS.map(photo => (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={activePhoto.id === photo.id}
                className={`cfg-thumb-btn ${photo.lightBg ? 'is-light' : ''}`}
                onClick={() => setPhotoId(photo.id)}
              >
                <img src={photo.src} alt="" loading="lazy" decoding="async" />
                <span>{photo.label}</span>
              </button>
            ))}
          </div>
          <a className="cfg-jump-specs" href="#technical-details">
            View in-the-box, W-9 downloads &amp; specs ↓
          </a>
        </div>

        <div className="cfg-builder-stack">
          <ConfigBuilder
            config={config}
            computed={computed}
            onSelectModel={selectModel}
            onSelectAccessory={selectAccessory}
            onPatchConfig={patchConfig}
          />

          <fieldset className="cfg-fieldset-box cfg-shipping-fieldset">
            <legend>Shipping destination</legend>
            <div className="cfg-shipping-pills" role="radiogroup" aria-label="Shipping destination">
              {Object.values(SHIPPING_ZONES).map(zone => {
                const active = config.shippingZone === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`cfg-model-pill cfg-shipping-pill ${active ? 'is-active' : ''}`}
                    onClick={() => selectShippingZone(zone.id)}
                  >
                    <strong>{zone.shortLabel}</strong>
                    <span>{zone.sublabel}</span>
                  </button>
                );
              })}
            </div>
            <p className={`cfg-shipping-note ${computed.isInternational ? 'is-intl' : ''}`}>
              {computed.shippingZone.notice}
            </p>
          </fieldset>
        </div>
      </div>

      {/* BELOW-THE-FOLD 5-TAB TECHNICAL & PROCUREMENT REFERENCE */}
      <DocsPanel modelId={config.model} computed={computed} />

      {/* STICKY BOTTOM PRODUCT ACTION BAR (Basler style) */}
      <div className="cfg-action-bar" role="region" aria-label="Order summary and checkout actions">
        <div className="cfg-action-bar-inner">
          <div className="cfg-bar-meta">
            <div>
              <span>Lead time</span>
              <strong>{computed.model.leadTime}</strong>
            </div>
            <div>
              <span>
                Est. Net Price{' '}
                <button
                  type="button"
                  className="cfg-cur-link"
                  onClick={() => patchConfig({ currency: config.currency === 'USD' ? 'EUR' : 'USD' })}
                  title="Switch currency preview"
                >
                  ({config.currency} ⇄)
                </button>
              </span>
              <strong className="cfg-mono cfg-bar-price">
                {computed.hasQuoteOnlyItem
                  ? 'Custom Quote'
                  : computed.isInternational
                    ? `${formatCurrency(computed.subtotalUsd, config.currency)} · Quote / PO`
                    : formatCurrency(computed.subtotalUsd, config.currency)}
              </strong>
            </div>
          </div>

          <div className="cfg-bar-controls">
            <div className="cfg-stepper" aria-label="Quantity">
              <button
                type="button"
                onClick={() => patchConfig({ qty: Math.max(1, config.qty - 1) })}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="cfg-mono">{config.qty}</span>
              <button
                type="button"
                onClick={() => patchConfig({ qty: Math.min(20, config.qty + 1) })}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button type="button" className="cfg-btn-primary cfg-bar-btn" onClick={() => setModalMode('quote')}>
              <span>Request PDF Quote</span>
              <ArrowIcon />
            </button>

            <button
              type="button"
              className="cfg-btn-secondary cfg-bar-btn"
              disabled={!computed.canStripeCheckout}
              title={
                computed.isInternational
                  ? 'International destinations require Formal PDF Quote / PO'
                  : computed.hasQuoteOnly
                    ? 'Custom Witness Cube requires PDF Quote / PO'
                    : 'Pay directly by card'
              }
              onClick={() => setModalMode('stripe')}
            >
              <span>Pay with Card</span>
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>

      {/* MODAL DIALOG */}
      <dialog
        ref={dialogRef}
        className="cfg-dialog"
        aria-label={modalMode === 'stripe' ? 'Direct Card Checkout' : 'Formal PDF Quote & PO Submission'}
        onCancel={e => {
          e.preventDefault();
          closeModal();
        }}
        onClick={e => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        <div className="cfg-dialog-inner">
          <div className="cfg-dialog-header">
            <div className="cfg-dialog-tabs">
              {modalMode === 'stripe' ? (
                <span className="eyebrow">STRIPE CARD CHECKOUT</span>
              ) : (
                <>
                  <button type="button" aria-pressed={modalMode === 'quote'} onClick={() => setModalMode('quote')}>
                    01 / Formal PDF Quote
                  </button>
                  <button type="button" aria-pressed={modalMode === 'po'} onClick={() => setModalMode('po')}>
                    02 / Upload University PO (0% Fee)
                  </button>
                </>
              )}
            </div>
            <button type="button" className="reader-close" onClick={closeModal} aria-label="Close modal">
              Close ×
            </button>
          </div>

          <Suspense fallback={<p className="cfg-doc-lead">Loading…</p>}>
            {modalMode === 'quote' && (
              <QuoteModal
                buyer={buyer}
                setBuyer={setBuyer}
                config={config}
                onPatchConfig={patchConfig}
                computed={computed}
                quoteNumber={activeQuoteNumber}
                issueDate={issueDate}
                validUntilDate={validUntilDate}
                hasTaxExemptFile={Boolean(poForm.taxExemptFileName)}
                issuedQuote={issuedQuote}
                onQuoteIssued={setIssuedQuote}
                onSwitchToPo={() => setModalMode('po')}
              />
            )}

            {modalMode === 'po' && (
              <PoUploadModal
                quoteNumber={activeQuoteNumber}
                issuedQuote={issuedQuote}
                onQuoteIssued={setIssuedQuote}
                config={config}
                buyer={buyer}
                poForm={poForm}
                setPoForm={setPoForm}
                onBackToQuote={() => setModalMode('quote')}
              />
            )}

            {modalMode === 'stripe' && (
              <StripePreviewModal
                config={config}
                buyer={buyer}
                setBuyer={setBuyer}
                issuedQuote={issuedQuote}
                computed={computed}
                onPatchConfig={patchConfig}
                onSwitchToQuote={() => setModalMode('quote')}
              />
            )}
          </Suspense>
        </div>
      </dialog>
    </article>
  );
}

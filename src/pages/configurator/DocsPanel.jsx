import React, { useState } from 'react';
import {
  ENGINEERING_DOWNLOADS,
  HFR_PRESETS,
  IN_THE_BOX,
  MODELS,
  REQUIRED_NOT_INCLUDED,
  TECHNICAL_SPECS,
} from '@/data/configurator-catalog.js';

const DOC_TABS = [
  { id: 'box', label: 'In the Box & Requirements' },
  { id: 'downloads', label: 'Downloads & Vendor W-9' },
  { id: 'specs', label: 'Specifications' },
  { id: 'compatibility', label: 'Compatibility' },
  { id: 'software', label: 'Software & OIDC' },
];

export function DocsPanel({ modelId = 'kit', computed = null }) {
  const [docTab, setDocTab] = useState('box');
  const activeModel = MODELS[modelId] || MODELS.kit;
  const includedItems = IN_THE_BOX[activeModel.id] || IN_THE_BOX.kit;
  const requiredItems = REQUIRED_NOT_INCLUDED[activeModel.id] || REQUIRED_NOT_INCLUDED.kit;

  return (
    <section className="cfg-tech-section" id="technical-details" aria-label="Technical specifications and documentation">
      <div className="cfg-tech-tabs" role="tablist" aria-label="Technical details">
        {DOC_TABS.map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={docTab === tab.id}
            onClick={() => setDocTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="cfg-tech-body" role="tabpanel">
        {docTab === 'box' && (
          <div className="cfg-box-panel">
            <div className="cfg-box-intro">
              <div>
                <p className="eyebrow">Deliverables &amp; Lab Readiness</p>
                <h2>In the Box &amp; Lab Requirements</h2>
              </div>
              <span className="cfg-model-context-pill">
                Showing: <strong>{activeModel.pillLabel}</strong> ({activeModel.sku})
              </span>
            </div>

            <div className="cfg-box-columns">
              <div className="cfg-box-card is-included">
                <div className="cfg-box-card-head">
                  <h3>Included in the Box</h3>
                  <span className="cfg-box-badge is-ok">{includedItems.length} items</span>
                </div>
                <ul className="cfg-box-list">
                  {includedItems.map(item => (
                    <li key={item.code}>
                      <span className="cfg-mono">{item.code}</span>
                      <div>
                        <div className="cfg-box-item-top">
                          <strong>{item.title}</strong>
                          {item.qty && <span className="cfg-mono cfg-box-qty">{item.qty}</span>}
                        </div>
                        <p>{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cfg-box-card is-required">
                <div className="cfg-box-card-head">
                  <h3>Required, Not Included</h3>
                  <span className="cfg-box-badge is-muted">Lab-supplied</span>
                </div>
                <ul className="cfg-box-list">
                  {requiredItems.map(item => (
                    <li key={item.code}>
                      <span className="cfg-mono cfg-req-code">{item.code}</span>
                      <div>
                        <strong>{item.title}</strong>
                        <p>{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {docTab === 'downloads' && (
          <div className="cfg-downloads-panel">
            <div className="cfg-box-intro">
              <div>
                <p className="eyebrow">Engineering &amp; Procurement Packet</p>
                <h2>Downloads &amp; Vendor W-9</h2>
                <p className="cfg-section-sub">
                  Hardware packages currently marked <em>Finalizing</em> are issued directly by Blux Engineering or Finance upon request—no placeholder files.
                </p>
              </div>
            </div>

            <div className="cfg-dl-grid">
              {ENGINEERING_DOWNLOADS.map(doc => (
                <article
                  key={doc.id}
                  className={`cfg-dl-card ${doc.highlight ? 'is-highlight' : ''}`}
                >
                  <div className="cfg-dl-top">
                    <span className="cfg-dl-cat">{doc.category}</span>
                    <span className={`cfg-dl-badge ${doc.ready ? 'is-ready' : 'is-pending'}`}>
                      {doc.status}
                    </span>
                  </div>
                  <h3>{doc.title}</h3>
                  <p className="cfg-dl-desc">{doc.description}</p>
                  <div className="cfg-dl-foot">
                    <span className="cfg-mono cfg-dl-format">{doc.format}</span>
                    <a
                      className={`cfg-dl-cta ${doc.ready ? 'is-ready' : ''}`}
                      href={doc.href}
                    >
                      {doc.actionLabel} →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {docTab === 'specs' && (
          <div className="cfg-tech-grid">
            <div className="cfg-tech-aside">
              <p className="eyebrow">Miniscope V4 Evo · Spec 1.0</p>
              <h2>Technical Specifications</h2>
              <p>Optics V4.2 / PCB V4.41. Optical simulations and internal bench figures are excluded.</p>
            </div>
            <table className="cfg-spec-table">
              <tbody>
                {TECHNICAL_SPECS.map(row => (
                  <tr key={row.key}>
                    <th scope="row">
                      <span className="cfg-spec-group">{row.group}</span>
                      {row.key}
                    </th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {docTab === 'compatibility' && (
          <div className="cfg-tech-grid">
            <div className="cfg-tech-aside">
              <p className="eyebrow">System Interoperability</p>
              <h2>Hardware &amp; Procurement Compatibility</h2>
              <p>
                Live compatibility checks reflect your current configuration alongside mechanical, optical, and international shipping constraints.
              </p>
            </div>
            <div className="cfg-compat-col">
              {computed && computed.checks?.length > 0 && (
                <div className="cfg-compat-live">
                  <p className="cfg-compat-kicker">Active Configuration Checks</p>
                  <ul className="cfg-checks-compact">
                    {computed.checks.map(chk => (
                      <li key={chk.code} className={`is-${chk.level}`}>
                        <span className="cfg-check-dot">
                          {chk.level === 'ok' ? 'PASS' : chk.level === 'warn' ? 'CHECK' : 'INFO'}
                        </span>
                        <div>
                          <strong>{chk.title}</strong>
                          <span>{chk.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <dl className="cfg-dl">
                <dt>Miniscope V4 Ecosystem &amp; Firmware</dt>
                <dd>
                  MiniDAQ ships pre-flashed with R4.14 Z2 firmware and connects via a single solder-free Ø0.3 mm U.FL coaxial cable carrying power, I²C control, and FPD-Link III video.
                </dd>
                <dt>GRIN Lens &amp; Cranial Mounting</dt>
                <dd>
                  Supports Ø1.0 mm GRIN lenses (5 mm dorsal or 10 mm deep subcortical) with Standard or Low-Volume baseplates (10 × 3 × 10 mm envelope) and Straight or Rotated stereotaxic holders.
                </dd>
                <dt>Behavioral Co-Recording (Witness Cube)</dt>
                <dd>
                  Multi-camera 3D behavioral tracking integrates via external TTL synchronization; Witness Cube orders route through Formal Quote / PO for lab-specific arena calibration.
                </dd>
                <dt>Shipping, Customs &amp; Compliance</dt>
                <dd>
                  US Domestic ships via standard FedEx / UPS (FOB Irvine, CA). International destinations automatically route to Formal Quote / PO for HS Code verification, customs documentation, and freight calculation (FOB Irvine, CA — Freight TBD).
                </dd>
              </dl>
            </div>
          </div>
        )}

        {docTab === 'software' && (
          <div className="cfg-tech-grid">
            <div className="cfg-tech-aside">
              <p className="eyebrow">BLUX Miniscope HFR · OIDC Portal</p>
              <h2>Software, ROI Presets &amp; Lab OIDC</h2>
              <p>
                Targets <code>x86_64 NixOS</code> with lossless FFV1 recording, SHA-256 verification, EWL Z-stack control, and local MCP API.
              </p>
            </div>
            <div className="cfg-compat-col">
              <table className="cfg-spec-table">
                <thead>
                  <tr>
                    <th>Requested Rate</th>
                    <th>Active ROI</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {HFR_PRESETS.map(preset => (
                    <tr key={preset.fps}>
                      <td className="cfg-mono">{preset.fps}</td>
                      <td className="cfg-mono">{preset.roi}</td>
                      <td>{preset.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <dl className="cfg-dl cfg-dl-spaced">
                <dt>Lab OIDC Claim &amp; Calibration Portal (Phase 2)</dt>
                <dd>
                  Serialized units include a factory serial verification card supporting institutional OIDC sign-in for factory calibration sheets, firmware bundles, and warranty tracking.
                </dd>
                <dt>Open-Source Attribution &amp; Research Use Only (RUO)</dt>
                <dd>
                  Based on the open-source Miniscope V4 design by the Aharoni Lab, UCLA (GPL-3.0). Hardware and software are strictly for academic and laboratory research (not for clinical or medical use).
                </dd>
              </dl>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

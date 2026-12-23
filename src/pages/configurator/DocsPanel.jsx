import React, { useState } from 'react';
import { HFR_PRESETS, TECHNICAL_SPECS } from '@/data/configurator-catalog.js';

const DOC_TABS = [
  { id: 'specs', label: 'Specifications' },
  { id: 'box', label: 'In the Box' },
  { id: 'software', label: 'Software & HFR' },
  { id: 'compliance', label: 'Fulfillment & Open Source' },
];

export function DocsPanel() {
  const [docTab, setDocTab] = useState('specs');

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

        {docTab === 'box' && (
          <div className="cfg-tech-grid">
            <div className="cfg-tech-aside">
              <p className="eyebrow">Kit Deliverables</p>
              <h2>What’s in the Box</h2>
              <p>Standard Miniscope V4 Evo Kit (BX-MS-V4) ships assembled and ready for lab integration.</p>
            </div>
            <ul className="cfg-box-list">
              <li>
                <span className="cfg-mono">01</span>
                <div>
                  <strong>Miniscope V4 Evo Headstage</strong>
                  <p>Assembled excitation, emission &amp; objective optics with solder-free rigid-flex PCB.</p>
                </div>
              </li>
              <li>
                <span className="cfg-mono">02</span>
                <div>
                  <strong>MiniDAQ USB Card &amp; Coaxial Tether</strong>
                  <p>Pre-flashed R4.14 Z2 acquisition card with Ø0.3 mm flexible U.FL tether.</p>
                </div>
              </li>
              <li>
                <span className="cfg-mono">03</span>
                <div>
                  <strong>Mounting Hardware</strong>
                  <p>Selected cranial baseplate with protective cap and stereotaxic alignment holder.</p>
                </div>
              </li>
              <li>
                <span className="cfg-mono">04</span>
                <div>
                  <strong>BLUX Miniscope HFR Software</strong>
                  <p>Offline x86_64 NixOS bundle, firmware tools, and quick-start guide (GPL-3.0).</p>
                </div>
              </li>
            </ul>
          </div>
        )}

        {docTab === 'software' && (
          <div className="cfg-tech-grid">
            <div className="cfg-tech-aside">
              <p className="eyebrow">BLUX Miniscope HFR</p>
              <h2>Software &amp; ROI Presets</h2>
              <p>
                Targets <code>x86_64 NixOS</code> with lossless FFV1 recording, SHA-256 verification, EWL Z-stack control, and local MCP API.
              </p>
            </div>
            <div>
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
            </div>
          </div>
        )}

        {docTab === 'compliance' && (
          <div className="cfg-tech-grid">
            <div className="cfg-tech-aside">
              <p className="eyebrow">Compliance &amp; Delivery</p>
              <h2>Fulfillment &amp; Open Source</h2>
              <p>Institutional PO / Wire (0% fee) and direct Stripe card settlement supported.</p>
            </div>
            <dl className="cfg-dl">
              <dt>Open-Source Attribution</dt>
              <dd>Based on the open-source Miniscope V4 design by the Aharoni Lab, UCLA (GPL-3.0).</dd>
              <dt>Research Use Only (RUO)</dt>
              <dd>Intended strictly for academic and laboratory research. Not for clinical or medical use.</dd>
              <dt>Shipping, Customs &amp; Tax</dt>
              <dd>
                Worldwide express shipping via DHL / FedEx. Prices exclude destination import customs duties and local VAT. Tax-exempt US universities and EU VAT labs should use PDF Quote + PO/Wire.
              </dd>
              <dt>Warranty &amp; SN Portal (Phase 2)</dt>
              <dd>
                12-month limited hardware warranty. Serialized units support lab OIDC claim for factory calibration downloads and offline software licenses.
              </dd>
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}

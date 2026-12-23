import React, { useState } from 'react';
import {
  ACCESSORY_GROUPS,
  MODELS,
  formatCurrency,
} from '@/data/configurator-catalog.js';

export function ConfigBuilder({
  config,
  computed,
  onSelectModel,
  onSelectAccessory,
  onPatchConfig,
}) {
  const [openHelp, setOpenHelp] = useState(null);
  const { model } = computed;

  return (
    <div className="cfg-right-col">
      {/* SHORT 2-TIER PRODUCT IDENTITY */}
      <div className="cfg-identity">
        <div className="cfg-identity-top">
          <span className="cfg-series">{model.series}</span>
          <span className="cfg-mono cfg-sku-pill">{computed.lines[0].sku}</span>
        </div>
        <h1>{model.name}</h1>
        <p className="cfg-subtitle">{model.subtitle}</p>

        {/* SCANNABLE 4-ITEM MICRO-SPEC STRIP (Basler style) */}
        <dl className="cfg-key-specs">
          {model.keySpecs.map(spec => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* SELECT YOUR MODEL (Basler bordered fieldset + pills) */}
      <fieldset className="cfg-fieldset-box">
        <legend>Select your model</legend>
        <div className="cfg-model-pills" role="radiogroup" aria-label="Select hardware model">
          {Object.values(MODELS).map(item => {
            const active = config.model === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`cfg-model-pill ${active ? 'is-active' : ''}`}
                onClick={() => onSelectModel(item.id)}
              >
                <strong>{item.pillLabel}</strong>
                <span>{item.pillSub}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* RECOMMENDED ACCESSORIES (Basler grouped category dropdowns + quiet (i) help) */}
      <fieldset className="cfg-fieldset-box">
        <legend>Recommended accessories</legend>
        <div className="cfg-acc-list">
          {ACCESSORY_GROUPS.map(group => {
            const options = group.optionsFor(config.model);
            const value = config.accessories[group.id] ?? options[0].id;
            const helpVisible = openHelp === group.id;
            const singleOption = options.length <= 1;

            return (
              <div className="cfg-acc-row" key={group.id}>
                <div className="cfg-acc-label-row">
                  <label htmlFor={`cfg-acc-${group.id}`}>{group.label}</label>
                  <button
                    type="button"
                    className="cfg-info-btn"
                    aria-expanded={helpVisible}
                    aria-label={`About ${group.label}`}
                    onClick={() => setOpenHelp(helpVisible ? null : group.id)}
                  >
                    i
                  </button>
                </div>
                {helpVisible && <p className="cfg-acc-help">{group.help}</p>}
                <select
                  id={`cfg-acc-${group.id}`}
                  value={value}
                  disabled={singleOption}
                  onChange={e => onSelectAccessory(group.id, e.target.value)}
                >
                  {options.map(opt => {
                    const priceText =
                      opt.deltaUsd == null
                        ? ''
                        : opt.deltaUsd > 0
                          ? `  (+${formatCurrency(opt.deltaUsd, config.currency)})`
                          : '';
                    return (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                        {priceText}
                      </option>
                    );
                  })}
                </select>
              </div>
            );
          })}
        </div>

        <label className="cfg-tax-toggle">
          <input
            type="checkbox"
            checked={config.taxExemptOrVat}
            onChange={e => onPatchConfig({ taxExemptOrVat: e.target.checked })}
          />
          <span>Tax-exempt US university / EU VAT-registered lab (0% fee PO / Wire)</span>
        </label>
      </fieldset>

      {/* COLLAPSIBLE BOM & COMPATIBILITY (Clean by default; opens on click) */}
      <details className="cfg-summary-collapse" open={computed.warnCount > 0}>
        <summary>
          <span className="cfg-summary-title">
            System summary &amp; compatibility ({computed.lines.length} {computed.lines.length === 1 ? 'item' : 'items'})
          </span>
          <span className={`cfg-status-pill ${computed.warnCount > 0 ? 'is-warn' : 'is-ok'}`}>
            {computed.warnCount > 0 ? `${computed.warnCount} check` : 'Ready'}
          </span>
        </summary>

        <div className="cfg-summary-body">
          <ul className="cfg-checks-compact">
            {computed.checks.map(chk => (
              <li key={chk.code} className={`is-${chk.level}`}>
                <span className="cfg-check-dot">{chk.level === 'ok' ? 'PASS' : chk.level === 'warn' ? 'CHECK' : 'INFO'}</span>
                <div>
                  <strong>{chk.title}</strong>
                  <span>{chk.detail}</span>
                </div>
              </li>
            ))}
          </ul>

          <table className="cfg-bom-table">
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
        </div>
      </details>
    </div>
  );
}

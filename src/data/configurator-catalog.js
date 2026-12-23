// Hardware catalog & deterministic compatibility/pricing engine.
// Model & accessory structure inspired by Basler's grouped accessory dropdown pattern:
// users immediately see the system categories (Optics, Acquisition, Cable, Mounting, Co-Recording).
// Prices are PROTOTYPE ESTIMATES pending official Blux price list (Q16/Q43).

export const EUR_PREVIEW_RATE = 0.92;
export const PO_RECOMMEND_THRESHOLD_USD = 2500;

export const MODELS = {
  kit: {
    id: 'kit',
    sku: 'BX-MS-V4',
    series: 'Neural Imaging',
    name: 'Miniscope V4 Evo',
    pillLabel: 'Miniscope V4 Evo Kit',
    pillSub: 'Headstage + MiniDAQ + Coax',
    unitUsd: 1650,
    leadTime: 'Est. 2–3 weeks',
    subtitle: 'Single-photon fluorescence microscope · Based on UCLA Aharoni Lab open-source design (GPL-3.0).',
    keySpecs: [
      { label: 'Mass', value: '2.6 g' },
      { label: 'FOV', value: '≥ 1.0 mm' },
      { label: 'E-Focus', value: '±200 µm EWL' },
      { label: 'Link', value: 'Single Coax' },
    ],
  },
  daq: {
    id: 'daq',
    sku: 'BX-MS-DAQ',
    series: 'Neural Imaging · Acquisition',
    name: 'MiniDAQ',
    pillLabel: 'MiniDAQ',
    pillSub: 'Standalone USB DAQ card',
    unitUsd: 240,
    leadTime: 'Est. 1–2 weeks',
    subtitle: 'Compact USB data acquisition card pre-flashed with R4.14 Z2 firmware for Miniscope V4 Evo.',
    keySpecs: [
      { label: 'Interface', value: 'USB' },
      { label: 'Sensor Link', value: 'U.FL Coax' },
      { label: 'Firmware', value: 'R4.14 Z2' },
      { label: 'Software', value: 'NixOS HFR' },
    ],
  },
};

export const ACCESSORY_GROUPS = [
  {
    id: 'grin',
    label: 'GRIN Lens',
    help: 'Optional Ø1.0 mm gradient-index lens (individual membrane box) for deep-tissue imaging.',
    optionsFor: () => [
      { id: 'none', label: '- select -', sku: null, name: null, deltaUsd: 0 },
      { id: 'grin5', label: 'Ø1.0 × 5 mm (shallow / dorsal)', sku: 'BX-MS-GRIN-5', name: 'GRIN Lens Ø1.0 × 5 mm', deltaUsd: 145 },
      { id: 'grin10', label: 'Ø1.0 × 10 mm (deep subcortical)', sku: 'BX-MS-GRIN-10', name: 'GRIN Lens Ø1.0 × 10 mm', deltaUsd: 165 },
    ],
  },
  {
    id: 'daq',
    label: 'Acquisition (DAQ)',
    help: 'MiniDAQ USB card is bundled with the V4 Kit; add a spare card if running backup rigs.',
    optionsFor: model =>
      model === 'kit'
        ? [
            { id: 'included', label: 'MiniDAQ USB Card (Included)', sku: null, name: null, deltaUsd: 0 },
            { id: 'spare', label: 'Included + Spare MiniDAQ Card', sku: 'BX-MS-DAQ', name: 'Spare MiniDAQ USB Card', deltaUsd: 240 },
          ]
        : [{ id: 'base', label: 'MiniDAQ USB Card (Selected model)', sku: null, name: null, deltaUsd: 0 }],
  },
  {
    id: 'cable',
    label: 'Coaxial Cable',
    help: 'Single Ø0.3 mm solder-free U.FL tether carrying power, I²C control, and FPD-Link III video.',
    optionsFor: model =>
      model === 'kit'
        ? [
            { id: 'included', label: 'Ø0.3 mm Coax Tether (Included)', sku: null, name: null, deltaUsd: 0 },
            { id: 'spare', label: 'Included + Spare Ø0.3 mm Tether', sku: 'BX-MS-COAX', name: 'Spare Ø0.3 mm Coax Tether', deltaUsd: 85 },
          ]
        : [
            { id: 'none', label: '- select -', sku: null, name: null, deltaUsd: 0 },
            { id: 'add', label: 'Ø0.3 mm Coax Tether (U.FL)', sku: 'BX-MS-COAX', name: 'Ø0.3 mm Coax Tether', deltaUsd: 85 },
          ],
  },
  {
    id: 'baseplate',
    label: 'Baseplate & Cap',
    help: 'Cranial mounting baseplate with protective cage cap (10 × 3 × 10 mm envelope).',
    optionsFor: model =>
      model === 'kit'
        ? [
            { id: 'bp1', label: 'Standard Mount (Included)', sku: null, name: null, deltaUsd: 0, variantCode: 'B1', variantText: 'Standard Baseplate' },
            { id: 'bp2', label: 'Low-Volume Mount (Included)', sku: null, name: null, deltaUsd: 0, variantCode: 'B2', variantText: 'Low-Volume Baseplate' },
            { id: 'bp1_pack', label: 'Standard + Spare 5-Pack', sku: 'BX-MS-BP-PK5', name: 'Spare Baseplate & Cap (×5)', deltaUsd: 190, variantCode: 'B1', variantText: 'Standard Baseplate' },
            { id: 'bp2_pack', label: 'Low-Volume + Spare 5-Pack', sku: 'BX-MS-BP-PK5', name: 'Spare Baseplate & Cap (×5)', deltaUsd: 190, variantCode: 'B2', variantText: 'Low-Volume Baseplate' },
          ]
        : [
            { id: 'none', label: '- select -', sku: null, name: null, deltaUsd: 0 },
            { id: 'pack5', label: 'Baseplate & Cap 5-Pack', sku: 'BX-MS-BP-PK5', name: 'Baseplate & Cap (×5)', deltaUsd: 190 },
          ],
  },
  {
    id: 'holder',
    label: 'Stereotaxic Holder',
    help: 'Alignment holder with Ø1/2" optical post, mini ball head, and dual thumbscrews.',
    optionsFor: model =>
      model === 'kit'
        ? [
            { id: 'straight', label: 'Straight Orientation (Included)', sku: null, name: null, deltaUsd: 0, variantCode: 'HS', variantText: 'Straight Holder' },
            { id: 'rotated', label: 'Rotated Orientation (Included)', sku: null, name: null, deltaUsd: 0, variantCode: 'HR', variantText: 'Rotated Holder' },
          ]
        : [
            { id: 'none', label: '- select -', sku: null, name: null, deltaUsd: 0 },
            { id: 'straight', label: 'Stereotaxic Holder (Straight)', sku: 'BX-MS-HLD', name: 'Stereotaxic Holder (Straight)', deltaUsd: 140 },
            { id: 'rotated', label: 'Stereotaxic Holder (Rotated)', sku: 'BX-MS-HLD', name: 'Stereotaxic Holder (Rotated)', deltaUsd: 140 },
          ],
  },
  {
    id: 'coreg',
    label: 'Behavioral Co-Recording',
    help: 'Pair Miniscope neural imaging with Witness Cube multi-camera 3D behavioral tracking (custom quote).',
    optionsFor: () => [
      { id: 'none', label: '- select -', sku: null, name: null, deltaUsd: 0 },
      { id: 'witness', label: 'Witness Cube System (Custom Quote)', sku: 'BX-WS-CUBE', name: 'Witness Cube Reference System', deltaUsd: null, quoteOnly: true },
    ],
  },
];

export const SHIPPING_REGIONS = [
  { id: 'US', label: 'United States (Express)', flatUsd: 35, taxNote: 'Stripe Tax calculates state sales tax; tax-exempt universities should use PDF Quote / PO.' },
  { id: 'CA', label: 'Canada (Express)', flatUsd: 65, taxNote: 'Excludes destination GST/HST & customs brokerage.' },
  { id: 'EU', label: 'EU / UK (Express)', flatUsd: 85, taxNote: 'Excludes import customs duties & VAT (enter EU VAT ID on Quote / PO).' },
  { id: 'APAC', label: 'Asia-Pacific (Express)', flatUsd: 95, taxNote: 'Excludes local import customs duties & VAT.' },
  { id: 'ROW', label: 'Rest of World (Express)', flatUsd: 120, taxNote: 'Excludes import customs duties; verify destination availability.' },
];

export const TECHNICAL_SPECS = [
  { group: 'Optics', key: 'Modality', value: 'Single-photon wide-field fluorescence' },
  { group: 'Optics', key: 'Field of View', value: '≥ 1.0 mm diameter' },
  { group: 'Optics', key: 'Working Distance', value: '≈ 1.0 mm (nominal)' },
  { group: 'Optics', key: 'Electronic Focus', value: '±200 µm electrowetting liquid lens (EWL)' },
  { group: 'Optics', key: 'Magnification / NA', value: '≈ 3.3× · Object-side NA ≈ 0.49 (achromatic)' },
  { group: 'Optics', key: 'Excitation LED', value: 'Lumileds LUXEON Z blue LED (Spec 1.0: 450 nm; ET470 check pending Q21)' },
  { group: 'Sensor & Mechanics', key: 'Image Sensor', value: 'onsemi PYTHON 480, global shutter, 608 × 608 px (4.8 µm)' },
  { group: 'Sensor & Mechanics', key: 'Nominal Rate', value: '≤ 30 fps full-frame (higher ROI presets via BLUX HFR software)' },
  { group: 'Sensor & Mechanics', key: 'Mass / Envelope', value: '2.6 g · 15.6 × 17.3 × 22.3 mm (22 mm height)' },
  { group: 'Sensor & Mechanics', key: 'Orientation IMU', value: 'Bosch BNO055 9-axis absolute orientation' },
  { group: 'Connectivity', key: 'Tether & Link', value: 'Single Ø0.3 mm coaxial cable (U.FL), TI FPD-Link III, solder-free' },
];

export const HFR_PRESETS = [
  { fps: '30 / 60 / 120 FPS', roi: '608 × 608 px', notes: 'Full sensor field' },
  { fps: '240 FPS', roi: '304 × 304 px', notes: 'Sensor ROI crop' },
  { fps: '480 FPS', roi: '256 × 256 px', notes: 'Sensor ROI crop' },
  { fps: '720 FPS', roi: '192 × 192 px', notes: 'Sensor ROI crop' },
  { fps: '1000 FPS (req.)', roi: '160 × 160 px', notes: 'Requested rate; actual rate shown live' },
];

export function defaultAccessoriesFor(model) {
  return model === 'daq'
    ? { grin: 'none', daq: 'base', cable: 'add', baseplate: 'none', holder: 'none', coreg: 'none' }
    : { grin: 'none', daq: 'included', cable: 'included', baseplate: 'bp1', holder: 'straight', coreg: 'none' };
}

export const DEFAULT_CONFIG_STATE = {
  model: 'kit', // 'kit' | 'daq'
  currency: 'USD',
  qty: 1,
  accessories: defaultAccessoriesFor('kit'),
  region: 'US',
  taxExemptOrVat: false,
};

export function formatCurrency(amountUsd, currency = 'USD') {
  if (amountUsd == null) return 'Custom Quote';
  const value = currency === 'EUR' ? Math.round(amountUsd * EUR_PREVIEW_RATE) : amountUsd;
  const symbol = currency === 'EUR' ? '€' : '$';
  return `${symbol}${value.toLocaleString('en-US')} ${currency}`;
}

export function buildQuoteNumber(date = new Date(), seed = 1042) {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const suffix = String(Math.abs(seed) % 10000).padStart(4, '0');
  return `BLUX-Q-${yyyy}${mm}-${suffix}`;
}

export function computeConfiguration(state) {
  const model = MODELS[state.model] || MODELS.kit;
  const qty = Math.max(1, Number(state.qty) || 1);
  const acc = state.accessories || defaultAccessoriesFor(model.id);

  const lines = [];
  const checks = [];

  // Resolve variant suffixes on Kit
  const bpGroup = ACCESSORY_GROUPS.find(g => g.id === 'baseplate');
  const hldGroup = ACCESSORY_GROUPS.find(g => g.id === 'holder');
  const bpOpt = bpGroup.optionsFor(model.id).find(o => o.id === acc.baseplate) || bpGroup.optionsFor(model.id)[0];
  const hldOpt = hldGroup.optionsFor(model.id).find(o => o.id === acc.holder) || hldGroup.optionsFor(model.id)[0];

  const baseSku =
    model.id === 'kit'
      ? `${model.sku}-${bpOpt?.variantCode || 'B1'}-${hldOpt?.variantCode || 'HS'}`
      : model.sku;
  const baseVariant =
    model.id === 'kit'
      ? `${bpOpt?.variantText || 'Standard Baseplate'} · ${hldOpt?.variantText || 'Straight Holder'} · incl. MiniDAQ & Coax`
      : 'Standalone USB card · R4.14 Z2 firmware';

  lines.push({
    sku: baseSku,
    baseSku: model.sku,
    name: model.pillLabel,
    variantLabel: baseVariant,
    quantity: qty,
    unitUsd: model.unitUsd,
    lineUsd: model.unitUsd * qty,
    quoteOnly: false,
  });

  // Append selected paid / quote-only accessories from dropdowns
  for (const group of ACCESSORY_GROUPS) {
    const opts = group.optionsFor(model.id);
    const chosen = opts.find(o => o.id === acc[group.id]) || opts[0];
    if (!chosen || !chosen.sku) continue;
    const itemQty = chosen.quoteOnly ? 1 : qty;
    lines.push({
      sku: chosen.sku,
      baseSku: chosen.sku,
      name: chosen.name,
      variantLabel: chosen.quoteOnly ? 'Custom configuration · Quote / PO required' : group.label,
      quantity: itemQty,
      unitUsd: chosen.deltaUsd,
      lineUsd: chosen.deltaUsd == null ? null : chosen.deltaUsd * itemQty,
      quoteOnly: Boolean(chosen.quoteOnly),
    });
  }

  // Compatibility checks
  if (model.id === 'kit') {
    checks.push({
      level: 'ok',
      code: 'KIT_COMPLETE',
      title: 'Acquisition chain complete',
      detail: 'Headstage, MiniDAQ card, and Ø0.3 mm coaxial tether are bundled together.',
    });
  } else if (acc.cable === 'none') {
    checks.push({
      level: 'warn',
      code: 'DAQ_WITHOUT_COAX',
      title: 'No coaxial cable selected',
      detail: 'MiniDAQ requires a Ø0.3 mm U.FL tether to connect to Miniscope V4.',
    });
  } else {
    checks.push({
      level: 'ok',
      code: 'DAQ_COAX_MATCHED',
      title: 'MiniDAQ + coaxial tether matched',
      detail: 'Pre-flashed R4.14 Z2 card paired with U.FL tether.',
    });
  }

  if (acc.grin && acc.grin !== 'none') {
    checks.push({
      level: 'info',
      code: 'GRIN_MATCH',
      title: 'Confirm GRIN lens depth',
      detail: 'Verify 5 mm vs 10 mm lens length matches your target region before PO.',
    });
  }

  checks.push({
    level: 'info',
    code: 'NIXOS_SOFTWARE',
    title: 'Software targets x86_64 NixOS',
    detail: 'BLUX Miniscope HFR ships as an offline NixOS bundle (GPL-3.0).',
  });

  const hasQuoteOnly = lines.some(l => l.quoteOnly);
  if (hasQuoteOnly) {
    checks.push({
      level: 'warn',
      code: 'QUOTE_ONLY_ITEM',
      title: 'Custom system requires PDF Quote / PO',
      detail: 'Witness Cube cannot be checked out via direct card payment.',
    });
  }

  const subtotalUsd = lines.reduce((sum, l) => sum + (l.lineUsd || 0), 0);
  const shippingRegion = SHIPPING_REGIONS.find(r => r.id === state.region) || SHIPPING_REGIONS[0];
  const shippingUsd = !hasQuoteOnly ? shippingRegion.flatUsd : 0;
  const recommendPoWire = hasQuoteOnly || subtotalUsd >= PO_RECOMMEND_THRESHOLD_USD || Boolean(state.taxExemptOrVat);

  if (recommendPoWire && !hasQuoteOnly) {
    checks.push({
      level: 'ok',
      code: 'PO_WIRE_RECOMMENDED',
      title: '0% fee Institutional PO / Wire recommended',
      detail: state.taxExemptOrVat
        ? 'Use PDF Quote + PO/Wire to apply university tax-exempt or EU VAT status.'
        : `Orders ≥ $${PO_RECOMMEND_THRESHOLD_USD.toLocaleString('en-US')} USD save card fees via PO / Wire.`,
    });
  }

  const warnCount = checks.filter(c => c.level === 'warn').length;

  return {
    model,
    lines,
    checks,
    warnCount,
    subtotalUsd,
    shippingUsd,
    shippingRegion,
    estimatedTotalUsd: subtotalUsd + shippingUsd,
    hasQuoteOnly,
    canStripeCheckout: !hasQuoteOnly,
    recommendPoWire,
  };
}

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

export const SHIPPING_ZONES = {
  us: {
    id: 'us',
    shortLabel: 'US Domestic',
    sublabel: 'Standard FedEx / UPS',
    label: 'US Domestic — Standard FedEx/UPS',
    incoterms: 'FOB Irvine, CA — Standard FedEx / UPS',
    quoteOnly: false,
    notice: 'Direct card checkout or 0% fee institutional PO / Wire available for standard US orders.',
  },
  intl: {
    id: 'intl',
    shortLabel: 'International (Quote / PO)',
    sublabel: 'Formal Quote / PO required',
    label: 'International — Formal Quote / PO Required',
    incoterms: 'FOB Irvine, CA — Freight TBD',
    quoteOnly: true,
    notice: 'International orders require a formal PDF Quote / PO so Blux can confirm HS Code classification, destination customs clearance, and international freight (FOB Irvine, CA — Freight TBD).',
  },
};

export const IN_THE_BOX = {
  kit: [
    {
      code: '01',
      title: 'Miniscope V4 Evo Headstage (Assembled)',
      qty: '×1',
      detail: 'Excitation, emission & objective optics (V4.2), onsemi PYTHON 480 global-shutter sensor, BNO055 9-axis IMU, ±200 µm EWL liquid lens, and solder-free rigid-flex PCB.',
    },
    {
      code: '02',
      title: 'MiniDAQ USB Acquisition Card',
      qty: '×1',
      detail: 'Compact USB data acquisition board pre-flashed with R4.14 Z2 firmware for full-frame and high-frame-rate ROI capture.',
    },
    {
      code: '03',
      title: 'Ø0.3 mm Flexible Coaxial Tether',
      qty: '×1',
      detail: 'Single solder-free U.FL micro-coaxial tether carrying power, bidirectional I²C control, and TI FPD-Link III video.',
    },
    {
      code: '04',
      title: 'Cranial Baseplate & Protective Cage Cap',
      qty: '×1 set',
      detail: 'Selected Standard or Low-Volume mounting baseplate with protective cap (10 × 3 × 10 mm envelope).',
    },
    {
      code: '05',
      title: 'Stereotaxic Alignment Holder',
      qty: '×1',
      detail: 'Selected Straight or Rotated orientation with Ø1/2" optical post, mini ball head, and dual thumbscrews.',
    },
    {
      code: '06',
      title: 'BLUX Miniscope HFR Software & Quick-Start Guide',
      qty: 'Digital',
      detail: 'Offline x86_64 NixOS software bundle (GPL-3.0), firmware utilities, and factory verification sheet.',
    },
  ],
  daq: [
    {
      code: '01',
      title: 'MiniDAQ USB Acquisition Card',
      qty: '×1',
      detail: 'Standalone USB acquisition card pre-flashed with R4.14 Z2 firmware, compatible with Miniscope V4 Evo headstages.',
    },
    {
      code: '02',
      title: 'Shielded USB Host Cable',
      qty: '×1',
      detail: 'Data-rated USB host tether for connecting MiniDAQ to an x86_64 NixOS acquisition workstation.',
    },
    {
      code: '03',
      title: 'BLUX Miniscope HFR Software & Firmware Utilities',
      qty: 'Digital',
      detail: 'Offline x86_64 NixOS bundle (GPL-3.0), udev permissions, and CLI firmware flashing tools.',
    },
    {
      code: '04',
      title: 'Factory Test & Serial Verification Card',
      qty: '×1',
      detail: 'Unit serial number, firmware build stamp, and bench check record for lab OIDC registration.',
    },
  ],
};

export const REQUIRED_NOT_INCLUDED = {
  kit: [
    {
      code: 'PC',
      title: 'Host Acquisition PC (x86_64 NixOS) & Optional GPU',
      detail: 'Dedicated x86_64 machine running NixOS with USB 3.x host port and NVMe SSD for lossless FFV1 recording; GPU recommended for offline motion correction / spike extraction.',
    },
    {
      code: 'SURG',
      title: 'Stereotaxic Frame & Cranial Surgical Tools',
      detail: 'Stereotaxic apparatus, micro-drill, dental acrylic/cement, anesthesia rig, and standard rodent surgery instruments.',
    },
    {
      code: 'PREP',
      title: 'Viral Vectors, Fluorescent Indicators & GRIN Prep',
      detail: 'GCaMP / indicator viral vectors, cranial window coverslips, and GRIN lens (unless added in the GRIN Lens selector above).',
    },
    {
      code: 'BEH',
      title: 'Commutator / Behavioral Arena & Sync Peripherals',
      detail: 'Optional active or passive slip-ring commutator for extended sessions, plus behavioral cameras unless co-ordered with Witness Cube.',
    },
  ],
  daq: [
    {
      code: 'HEAD',
      title: 'Miniscope V4 Headstage & Mounting Hardware',
      detail: 'Standalone MiniDAQ does not include a microscope headstage, cranial baseplate, or stereotaxic alignment holder.',
    },
    {
      code: 'COAX',
      title: 'Ø0.3 mm U.FL Coaxial Tether (Unless Selected)',
      detail: 'Required to link MiniDAQ to a Miniscope V4 headstage; add via the Coaxial Cable dropdown if your lab does not already have spares.',
    },
    {
      code: 'PC',
      title: 'Host Acquisition PC (x86_64 NixOS) & Storage',
      detail: 'Dedicated x86_64 NixOS host with USB 3.x controller and fast SSD storage for uninterrupted high-frame-rate capture.',
    },
    {
      code: 'SYNC',
      title: 'External TTL / Behavioral Trigger Cabling',
      detail: 'BNC/TTL sync wiring or behavioral tracking hardware if synchronizing neural frames with external behavioral rigs.',
    },
  ],
};

export const ENGINEERING_DOWNLOADS = [
  {
    id: 'vendor-w9',
    category: 'Institutional Procurement',
    title: 'Signed W-9 & University Vendor Onboarding Packet (PDF)',
    format: 'PDF Packet',
    status: 'Finalizing with Blux Finance',
    ready: false,
    highlight: true,
    description: 'Signed IRS Form W-9, ACH / wire banking letter, and Blux Inc. vendor registration details required by university purchasing & accounts-payable portals.',
    actionLabel: 'Request Signed W-9 Packet',
    href: 'mailto:contact@bluxlabs.com?subject=Signed%20W-9%20%26%20University%20Vendor%20Onboarding%20Packet',
    external: false,
  },
  {
    id: 'datasheet',
    category: 'Hardware Specification',
    title: 'Miniscope V4 Evo & MiniDAQ Datasheet',
    format: 'PDF · Spec 1.0',
    status: 'Finalizing with Blux Hardware',
    ready: false,
    description: 'Consolidated optical (V4.2), PCB (V4.41), sensor, mass/envelope, and electrical interface reference for lab review and grant attachments.',
    actionLabel: 'Request Pre-Release PDF',
    href: 'mailto:contact@bluxlabs.com?subject=Datasheet%20Request%20-%20Miniscope%20V4%20Evo',
    external: false,
  },
  {
    id: 'step-cad',
    category: 'Mechanical CAD',
    title: 'Mechanical STEP CAD Package',
    format: 'STEP (.stp)',
    status: 'Finalizing with Blux Hardware',
    ready: false,
    description: '3D STEP assemblies for the 15.6 × 17.3 × 22.3 mm headstage, Standard & Low-Volume baseplates, and stereotaxic holder clearance verification.',
    actionLabel: 'Request STEP Package',
    href: 'mailto:contact@bluxlabs.com?subject=STEP%20CAD%20Request%20-%20Miniscope%20V4%20Evo',
    external: false,
  },
  {
    id: 'wiring-pinout',
    category: 'Electrical & Interface',
    title: 'Wiring, U.FL Coax & Sync Pinout Diagram',
    format: 'PDF · R4.14 Z2',
    status: 'Finalizing with Blux Hardware',
    ready: false,
    description: 'MiniDAQ connector map, solder-free U.FL FPD-Link III signal routing, and external TTL trigger pinout for behavioral co-recording.',
    actionLabel: 'Request Pinout Diagram',
    href: 'mailto:contact@bluxlabs.com?subject=Wiring%20%26%20Pinout%20Diagram%20Request%20-%20MiniDAQ',
    external: false,
  },
  {
    id: 'software-docs',
    category: 'Software & Firmware',
    title: 'Open-Source Software & Firmware Documentation',
    format: 'Web · GPL-3.0',
    status: 'Ready',
    ready: true,
    description: 'Miniscope V4 Evo architecture overview, BLUX HFR NixOS acquisition workflow, ROI frame-rate presets, and UCLA Aharoni Lab open-source notes.',
    actionLabel: 'Open Product & Software Docs',
    href: '/products/miniscope-v4-evo/',
    external: false,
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
  shippingZone: 'us', // 'us' | 'intl'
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

  const shippingZoneId = state.shippingZone === 'intl' ? 'intl' : 'us';
  const shippingZone = SHIPPING_ZONES[shippingZoneId];
  const isInternational = shippingZoneId === 'intl';

  const hasQuoteOnlyItem = lines.some(l => l.quoteOnly);
  if (hasQuoteOnlyItem) {
    checks.push({
      level: 'warn',
      code: 'QUOTE_ONLY_ITEM',
      title: 'Custom system requires PDF Quote / PO',
      detail: 'Witness Cube cannot be checked out via direct card payment.',
    });
  }

  if (isInternational) {
    checks.push({
      level: 'warn',
      code: 'INTL_QUOTE_REQUIRED',
      title: 'International destination requires Formal Quote / PO',
      detail: 'HS Code classification, destination customs duties/VAT, and freight (FOB Irvine, CA — Freight TBD) are confirmed on the formal quote prior to invoicing.',
    });
  }

  const quoteOnly = hasQuoteOnlyItem || isInternational;
  const subtotalUsd = lines.reduce((sum, l) => sum + (l.lineUsd || 0), 0);
  const effectiveRegionId = isInternational && (!state.region || state.region === 'US') ? 'EU' : state.region;
  const shippingRegion = SHIPPING_REGIONS.find(r => r.id === effectiveRegionId) || SHIPPING_REGIONS[0];
  const shippingUsd = !quoteOnly ? shippingRegion.flatUsd : 0;
  const recommendPoWire = quoteOnly || subtotalUsd >= PO_RECOMMEND_THRESHOLD_USD || Boolean(state.taxExemptOrVat);

  if (recommendPoWire && !quoteOnly) {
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
    shippingZone,
    isInternational,
    shippingRegion,
    estimatedTotalUsd: subtotalUsd + shippingUsd,
    quoteOnly,
    hasQuoteOnly: quoteOnly,
    hasQuoteOnlyItem,
    canStripeCheckout: !quoteOnly,
    recommendPoWire,
  };
}

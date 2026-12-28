// Client for Blux headless store & formal quotation API (https://api.bluxlabs.com).
// Never sends client-computed prices; all pricing and totals are computed authoritatively on the server.

export const STORE_API_BASE = (import.meta.env.VITE_STORE_API_URL || 'https://api.bluxlabs.com').replace(/\/+$/, '');

async function parseApiResponse(res) {
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }
  if (!res.ok) {
    const message = data?.error?.message || `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    err.code = data?.error?.code || 'API_ERROR';
    err.details = data?.error?.details;
    throw err;
  }
  return data;
}

export async function checkStoreHealth(signal) {
  const res = await fetch(`${STORE_API_BASE}/healthz`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  return parseApiResponse(res);
}

export async function issueFormalQuote({ config, buyer, hasTaxExemptFile = false }) {
  const taxExempt = Boolean(config.taxExemptOrVat || buyer.taxId.trim() || hasTaxExemptFile);
  const payload = {
    model: config.model,
    qty: config.qty,
    accessories: config.accessories,
    currency: config.currency,
    shippingZone: config.shippingZone,
    region: config.region,
    taxExempt,
    buyerName: buyer.piName.trim(),
    buyerEmail: buyer.email.trim(),
    institution: buyer.institution.trim(),
    shippingAddress: buyer.cityPostal.trim(),
    taxId: buyer.taxId.trim(),
    notes: buyer.notes.trim(),
  };

  const res = await fetch(`${STORE_API_BASE}/v1/quotes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const data = await parseApiResponse(res);
  const resolvedPdfUrl = data.pdfPath ? `${STORE_API_BASE}${data.pdfPath}` : data.pdfUrl;
  return {
    ...data,
    resolvedPdfUrl,
  };
}

export async function submitInstitutionalPo({
  quoteNumber,
  poNumber,
  institution,
  buyerEmail,
  buyerName,
  notes,
  poFile,
  taxExemptFile,
}) {
  const form = new FormData();
  form.append('poNumber', poNumber.trim());
  form.append('quoteNumber', quoteNumber.trim());
  form.append('institution', institution.trim());
  if (buyerEmail?.trim()) form.append('buyerEmail', buyerEmail.trim());
  if (buyerName?.trim()) form.append('buyerName', buyerName.trim());
  if (notes?.trim()) form.append('notes', notes.trim());
  if (poFile) form.append('poFile', poFile, poFile.name);
  if (taxExemptFile) form.append('taxExemptFile', taxExemptFile, taxExemptFile.name);

  const res = await fetch(`${STORE_API_BASE}/v1/po`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: form,
  });
  return parseApiResponse(res);
}

export async function createStripeCheckout({ config, buyer, quoteNumber }) {
  const payload = quoteNumber
    ? {
        quoteNumber,
        buyerEmail: buyer.email.trim() || undefined,
        buyerName: buyer.piName.trim() || undefined,
        institution: buyer.institution.trim() || undefined,
      }
    : {
        model: config.model,
        qty: config.qty,
        accessories: config.accessories,
        currency: config.currency,
        shippingZone: config.shippingZone,
        region: config.region,
        taxExempt: Boolean(config.taxExemptOrVat || buyer.taxId.trim()),
        buyerEmail: buyer.email.trim(),
        buyerName: buyer.piName.trim(),
        institution: buyer.institution.trim(),
        shippingAddress: buyer.cityPostal.trim(),
      };

  const res = await fetch(`${STORE_API_BASE}/v1/checkout/stripe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return parseApiResponse(res);
}

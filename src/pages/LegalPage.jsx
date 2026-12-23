import React from 'react';
import { Action } from '@/components/Action.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { ChapterFacet } from '@/components/ChapterFacet.jsx';
import '@/styles/pages/legal-page.css';

const LAST_UPDATED = 'December 2026';

function LegalShell({
  id,
  kicker,
  title,
  titleAccent,
  deck,
  activePath,
  sections,
  children,
}) {
  return (
    <section id={id} className="legal-page" aria-labelledby={`${id}-title`}>
      <header className="legal-hero">
        <ChapterFacet />
        <div className="legal-hero-top">
          <p className="section-label">{kicker}</p>
          <div className="legal-doc-switch" role="navigation" aria-label="Compliance documents">
            <a
              href="/legal/privacy/"
              aria-current={activePath === '/legal/privacy/' ? 'page' : undefined}
            >
              Privacy Policy
            </a>
            <a
              href="/legal/terms/"
              aria-current={activePath === '/legal/terms/' ? 'page' : undefined}
            >
              Terms &amp; RUO
            </a>
          </div>
        </div>

        <h1 id={`${id}-title`}>
          {title} <span>{titleAccent}</span>
        </h1>
        <p className="legal-deck">{deck}</p>

        <div className="legal-meta-bar">
          <span className="legal-draft-banner" role="note">
            <span className="legal-draft-dot" aria-hidden="true" />
            Draft framework — pending final Blux Inc. legal review
          </span>
          <span className="legal-updated">Framework revision: {LAST_UPDATED}</span>
        </div>
      </header>

      <div className="legal-layout">
        <aside className="legal-rail" aria-label="Section index">
          <p className="eyebrow">Contents</p>
          <ol className="legal-toc">
            {sections.map(section => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span className="legal-toc-num">{section.num}</span>
                  <span>{section.shortTitle}</span>
                </a>
              </li>
            ))}
          </ol>
          <div className="legal-rail-contact">
            <p className="eyebrow">Compliance &amp; Procurement</p>
            <a href="mailto:contact@bluxlabs.com">contact@bluxlabs.com</a>
            <a href="/contact/">Submit an inquiry →</a>
          </div>
        </aside>

        <div className="legal-body">{children}</div>
      </div>
    </section>
  );
}

const PRIVACY_SECTIONS = [
  { id: 'privacy-scope', num: '01', shortTitle: 'Scope & Entity' },
  { id: 'privacy-collection', num: '02', shortTitle: 'Information Collected' },
  { id: 'privacy-use', num: '03', shortTitle: 'How We Use Data' },
  { id: 'privacy-nosale', num: '04', shortTitle: 'No-Sale Commitment' },
  { id: 'privacy-processors', num: '05', shortTitle: 'Service Providers' },
  { id: 'privacy-retention', num: '06', shortTitle: 'Retention & Security' },
  { id: 'privacy-rights', num: '07', shortTitle: 'Your Rights & Contact' },
];

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      id="legal-privacy"
      kicker="Legal / Institutional Privacy Policy"
      title="Privacy"
      titleAccent="Policy."
      deck="How Blux Inc. handles institutional contact inquiries, hardware quote requests, purchase orders, and technical communications."
      activePath="/legal/privacy/"
      sections={PRIVACY_SECTIONS}
    >
      <article id="privacy-scope" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">01</span>
          <h2>Scope &amp; Entity Information</h2>
        </div>
        <p>
          This Privacy Policy describes how <strong>Blux Inc.</strong> (&ldquo;Blux,&rdquo; &ldquo;Blux Labs,&rdquo;
          &ldquo;we,&rdquo; or &ldquo;us&rdquo;) collects, uses, and protects information submitted through{' '}
          <a href="https://bluxlabs.com">bluxlabs.com</a>, our hardware configurator and quote tools, direct email
          correspondence, and institutional procurement workflows.
        </p>
        <p>
          Blux Inc. serves academic laboratories, research universities, government institutes, and biotechnology
          organizations primarily within the United States and internationally. Our website and instruments are designed
          for institutional research personnel and are not directed to consumers under 18 years of age.
        </p>
      </article>

      <article id="privacy-collection" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">02</span>
          <h2>Information We Collect</h2>
        </div>
        <p>We collect only the information needed to communicate with your laboratory and fulfill orders:</p>
        <ul className="legal-list">
          <li>
            <strong>Contact Inquiries &amp; Consultations:</strong> Name, institutional email address, affiliation or
            laboratory name, research area, and message content submitted via our contact form or direct email.
          </li>
          <li>
            <strong>Quote Requests &amp; Hardware Configurations:</strong> Selected hardware configurations (such as
            Miniscope V4 Evo, MiniDAQ, or Witness System components), requested quantities, shipping destination, and
            principal investigator or procurement officer contact details.
          </li>
          <li>
            <strong>Purchase Order (PO) &amp; Billing Processing:</strong> Institutional billing addresses, shipping
            addresses, PO numbers, tax-exemption certificates, wire/ACH remittance references, and payment confirmation
            records. Payment card details are processed directly by our payment processor (Stripe) and are never stored
            on Blux servers.
          </li>
          <li>
            <strong>Basic Operational Logs:</strong> Standard web server access metadata (such as timestamp, requested
            path, and error diagnostics) used strictly for site reliability and security.
          </li>
        </ul>
      </article>

      <article id="privacy-use" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">03</span>
          <h2>How We Use Information</h2>
        </div>
        <p>Information provided to Blux Inc. is used exclusively for legitimate scientific and commercial operations:</p>
        <ul className="legal-list">
          <li>Responding to technical questions, hardware compatibility checks, and research collaboration inquiries.</li>
          <li>Preparing formal PDF quotes, vendor onboarding packets, W-9 / tax documentation, and institutional invoices.</li>
          <li>Processing purchase orders, credit card or ACH/wire payments, shipment logistics, and customs documentation.</li>
          <li>Providing hardware warranty service, RMA coordination, software updates, and Research Use Only (RUO) compliance notices.</li>
          <li>Complying with applicable US federal and state accounting, export-control, and tax-reporting requirements.</li>
        </ul>
      </article>

      <article id="privacy-nosale" className="legal-card legal-card-highlight">
        <div className="legal-card-head">
          <span className="legal-index">04</span>
          <h2>No-Sale &amp; No-Ad-Tracking Commitment</h2>
        </div>
        <p>
          <strong>Blux Inc. does not sell, rent, or trade your personal or institutional information</strong> to data
          brokers, marketers, or third parties for monetary or other valuable consideration.
        </p>
        <p>
          We do not run cross-site behavioral advertising trackers on <code>bluxlabs.com</code>. We do not use customer
          inquiries, grant details, or experimental specifications for unrelated commercial profiling.
        </p>
      </article>

      <article id="privacy-processors" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">05</span>
          <h2>Service Providers &amp; Limited Disclosure</h2>
        </div>
        <p>
          We share information only with trusted infrastructure and logistics partners to the extent necessary to deliver
          requested services:
        </p>
        <ul className="legal-list">
          <li>
            <strong>Payment Processing:</strong> Card and ACH checkout transactions are processed by Stripe under PCI-DSS
            security standards.
          </li>
          <li>
            <strong>Shipping &amp; Fulfillment:</strong> Freight and parcel carriers receive recipient name, lab delivery
            address, and delivery contact details strictly for shipment delivery and customs clearance.
          </li>
          <li>
            <strong>Forms &amp; Communications:</strong> Email and inquiry form providers used to receive and track your
            requests.
          </li>
          <li>
            <strong>Legal Compliance:</strong> Where required to comply with a valid legal process, court order, or
            regulatory obligation.
          </li>
        </ul>
      </article>

      <article id="privacy-retention" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">06</span>
          <h2>Data Retention &amp; Security</h2>
        </div>
        <p>
          We retain inquiry records only as long as reasonably necessary to support ongoing technical correspondence with
          your laboratory. Formal quotes, purchase orders, invoices, and warranty/RMA records are retained for up to
          seven (7) years (or as otherwise required by US tax, corporate accounting, and institutional audit standards).
        </p>
        <p>
          We maintain administrative, technical, and access-control safeguards designed to protect institutional contact
          and procurement records from unauthorized access, loss, or alteration.
        </p>
      </article>

      <article id="privacy-rights" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">07</span>
          <h2>Your Rights &amp; Contact Information</h2>
        </div>
        <p>
          You may request access to, correction of, or deletion of personal contact details you have submitted to Blux
          Inc. (subject to records we are legally required to retain for completed transactions or tax compliance).
        </p>
        <p>
          To submit a privacy or data deletion request, email{' '}
          <a href="mailto:contact@bluxlabs.com?subject=Privacy%20%26%20Data%20Request">contact@bluxlabs.com</a> with the
          subject line <em>&ldquo;Privacy &amp; Data Request.&rdquo;</em> We aim to respond to all verified institutional
          requests within 15 business days.
        </p>
        <div className="legal-card-actions">
          <Action href="/legal/terms/">
            Read Terms of Sale &amp; RUO <ArrowIcon />
          </Action>
          <Action href="/contact/">
            Contact Blux Labs <ArrowIcon />
          </Action>
        </div>
      </article>
    </LegalShell>
  );
}

const TERMS_SECTIONS = [
  { id: 'terms-ruo', num: '01', shortTitle: 'Research Use Only (RUO)' },
  { id: 'terms-orders', num: '02', shortTitle: 'Quotes & Orders' },
  { id: 'terms-payment', num: '03', shortTitle: 'PO, Wire & Card Terms' },
  { id: 'terms-shipping', num: '04', shortTitle: 'Shipping & Lead Times' },
  { id: 'terms-warranty', num: '05', shortTitle: 'Warranty & Returns' },
  { id: 'terms-ip', num: '06', shortTitle: 'Software & Open Source' },
  { id: 'terms-liability', num: '07', shortTitle: 'Liability & Governing Law' },
  { id: 'terms-contact', num: '08', shortTitle: 'Billing & Support' },
];

export function TermsAndRuoPage() {
  return (
    <LegalShell
      id="legal-terms"
      kicker="Legal / Terms of Sale & Regulatory Notice"
      title="Terms of Sale"
      titleAccent="& RUO."
      deck="Commercial terms, institutional PO and card payment policies, limited warranty, return framework, and mandatory Research Use Only (RUO) notice for Blux Inc. instruments."
      activePath="/legal/terms/"
      sections={TERMS_SECTIONS}
    >
      <article id="terms-ruo" className="legal-card legal-ruo-callout" aria-labelledby="ruo-heading">
        <div className="legal-ruo-badge">Mandatory Regulatory Notice · RUO</div>
        <div className="legal-card-head">
          <span className="legal-index">01</span>
          <h2 id="ruo-heading">Research Use Only (RUO) Disclaimer</h2>
        </div>
        <p className="legal-ruo-lead">
          All hardware instruments, acquisition boards, optical assemblies, behavioral rigs, accessories, and software
          supplied by Blux Inc. (including Miniscope V4 Evo, MiniDAQ, Witness System, and associated software) are sold
          strictly for <strong>Laboratory Research Use Only (RUO)</strong>.
        </p>
        <ul className="legal-list">
          <li>
            <strong>Not FDA-Cleared or Medical Devices:</strong> Blux products have <strong>not</strong> been cleared,
            approved, or licensed by the U.S. Food and Drug Administration (FDA) or any other regulatory authority for
            clinical, diagnostic, or therapeutic use.
          </li>
          <li>
            <strong>Prohibited Uses:</strong> Products must <strong>not</strong> be used in human clinical trials,
            patient care, medical diagnosis, clinical decision-making, or any procedure involving human subjects unless
            independently authorized under an appropriate regulatory exemption obtained solely by the purchaser.
          </li>
          <li>
            <strong>Qualified Institutional Buyers:</strong> By requesting a quote or placing an order, the buyer
            represents that it is a qualified academic, government, or industrial research organization and assumes full
            responsibility for compliance with institutional animal care (IACUC), biosafety, and laboratory safety
            protocols.
          </li>
        </ul>
      </article>

      <article id="terms-orders" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">02</span>
          <h2>Quotes, Pricing &amp; Order Acceptance</h2>
        </div>
        <p>
          Formal written quotes generated via the Blux configurator or issued by Blux Inc. sales engineering are valid
          for <strong>thirty (30) calendar days</strong> from the date of issue unless otherwise specified on the quote.
        </p>
        <ul className="legal-list">
          <li>
            <strong>Currency &amp; Taxes:</strong> All prices are stated in United States Dollars (USD) and exclude
            applicable sales tax, VAT, import duties, customs brokerage, and shipping charges unless itemized on the
            quote or invoice.
          </li>
          <li>
            <strong>Order Confirmation:</strong> An order or institutional Purchase Order becomes binding only upon
            written order confirmation or invoice issuance by Blux Inc.
          </li>
          <li>
            <strong>Pre-Production &amp; Bench-Prototype Hardware:</strong> Certain Blux instruments are bench-built or
            in active hardware iteration; specifications and lead times confirmed on your written quote govern over
            general website descriptions.
          </li>
        </ul>
      </article>

      <article id="terms-payment" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">03</span>
          <h2>Institutional PO, Wire &amp; Card Payment Terms</h2>
        </div>
        <p>Blux Inc. supports standard academic and commercial research procurement methods:</p>
        <div className="legal-terms-grid">
          <div className="legal-mini-card">
            <h3>Card &amp; P-Card Checkout (Stripe)</h3>
            <p>
              Institutional procurement cards (P-Cards), corporate credit/debit cards, and ACH payments are processed
              securely through Stripe. Card orders are authorized and captured upon order confirmation, with itemized
              receipts issued immediately for grant reconciliation.
            </p>
          </div>
          <div className="legal-mini-card">
            <h3>Institutional Purchase Orders (Net 30)</h3>
            <p>
              Verified U.S. universities, federal/state research institutes, and established R&amp;D organizations may
              order via formal Purchase Order on <strong>Net-30</strong> terms from invoice date, payable by ACH or
              domestic/international wire transfer.
            </p>
          </div>
        </div>
        <p>
          Tax-exempt institutions must provide a valid state tax-exemption certificate prior to invoicing. For custom
          multi-unit builds or international orders, Blux Inc. may require prepayment or a milestone deposit as stated on
          the formal quote.
        </p>
      </article>

      <article id="terms-shipping" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">04</span>
          <h2>Shipping, Lead Times &amp; Inspection</h2>
        </div>
        <p>
          Unless explicitly stated otherwise on a written quote, shipments are made <strong>FOB Origin (EXW Blux
          fulfillment facility, California, USA)</strong>. Risk of loss and title to hardware transfer to the purchaser
          upon tender to the carrier.
        </p>
        <ul className="legal-list">
          <li>
            <strong>Estimated Lead Times:</strong> Standard bench-assembled kits typically ship within the lead time
            window stated on the order confirmation. Lead times are good-faith estimates and may vary with optical or
            electronic component availability.
          </li>
          <li>
            <strong>Inspection on Delivery:</strong> Purchasers must inspect shipments promptly and report any transit
            damage, missing items, or non-conformance within <strong>ten (10) business days</strong> of delivery to{' '}
            <a href="mailto:contact@bluxlabs.com">contact@bluxlabs.com</a>.
          </li>
        </ul>
      </article>

      <article id="terms-warranty" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">05</span>
          <h2>Limited Warranty, Returns &amp; Refund Policy</h2>
        </div>
        <p>
          Blux Inc. stands behind the workmanship of our laboratory instruments with a transparent warranty and return
          framework suitable for institutional purchasing:
        </p>
        <ul className="legal-list">
          <li>
            <strong>12-Month Limited Hardware Warranty:</strong> Standard Blux hardware assemblies (such as Miniscope
            headstages, MiniDAQ acquisition boards, and Witness Rig structural/electronics modules) are warranted against
            defects in materials and workmanship under normal laboratory use for <strong>twelve (12) months</strong>{' '}
            from the date of delivery. Blux&rsquo;s sole obligation is to repair, replace, or credit the defective
            component.
          </li>
          <li>
            <strong>Warranty Exclusions:</strong> Warranty does not cover consumables (e.g., GRIN lenses, baseplates,
            adhesives, cables subject to animal chew damage), optical contamination, unauthorized hardware modifications,
            improper voltage/electrostatic discharge, or damage outside published operating specifications.
          </li>
          <li>
            <strong>30-Day Return &amp; RMA Policy:</strong> Unopened, unused standard catalog items may be returned
            within <strong>thirty (30) calendar days</strong> of delivery with a pre-approved Return Merchandise
            Authorization (RMA). Custom-configured builds, opened optical consumables, and implanted components are
            non-returnable unless defective on arrival (DOA).
          </li>
          <li>
            <strong>Order Cancellations &amp; Refunds:</strong> Standard orders may be canceled prior to shipment for a
            full refund. Approved refunds for returned or canceled items are issued to the original payment method (card,
            ACH, or institutional credit memo) within <strong>7–10 business days</strong> after inspection of the
            returned hardware.
          </li>
        </ul>
      </article>

      <article id="terms-ip" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">06</span>
          <h2>Software License &amp; Open-Source Attribution</h2>
        </div>
        <p>
          Certain Blux neuroimaging instruments build upon open-source academic designs, including the UCLA Aharoni Lab
          Miniscope V4 architecture. Applicable open-source hardware and software components remain governed by their
          respective open-source licenses.
        </p>
        <p>
          Proprietary Blux firmware, high-frame-rate acquisition software, and Witness Engine algorithms are licensed—not
          sold—on a non-exclusive, non-transferable basis solely for internal research operation alongside authorized
          Blux hardware and workflows.
        </p>
      </article>

      <article id="terms-liability" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">07</span>
          <h2>Limitation of Liability &amp; Governing Law</h2>
        </div>
        <p>
          EXCEPT FOR THE EXPRESS LIMITED WARRANTY ABOVE, BLUX INC. DISCLAIMS ALL OTHER WARRANTIES, EXPRESS OR IMPLIED,
          INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
        </p>
        <p>
          To the maximum extent permitted by applicable law, Blux Inc.&rsquo;s aggregate liability arising out of or
          related to any product or order shall not exceed the actual purchase price paid by the buyer for the specific
          product giving rise to the claim. In no event shall Blux Inc. be liable for indirect, incidental,
          consequential, or special damages, including loss of experimental data, research time, animals, or grant
          funding.
        </p>
        <p>
          These Terms are governed by the laws of the State of California (subject to final corporate counsel confirmation
          upon ratification of this draft framework), without regard to conflict-of-law principles.
        </p>
      </article>

      <article id="terms-contact" className="legal-card">
        <div className="legal-card-head">
          <span className="legal-index">08</span>
          <h2>Billing, RMA &amp; Legal Contact</h2>
        </div>
        <p>
          For vendor onboarding packets, W-9 requests, Purchase Order submission, RMA authorization, or questions about
          these terms, contact Blux Inc. directly at{' '}
          <a href="mailto:contact@bluxlabs.com">contact@bluxlabs.com</a>.
        </p>
        <div className="legal-card-actions">
          <Action href="/configure/">
            Configure &amp; Request Quote <ArrowIcon />
          </Action>
          <Action href="/legal/privacy/">
            Read Privacy Policy <ArrowIcon />
          </Action>
        </div>
      </article>
    </LegalShell>
  );
}

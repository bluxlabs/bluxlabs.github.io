import React from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { contactFormUrl, googleFormLinks } from '@/data/contact-config.js';
import '@/styles/pages/contact-page.css';

// Use Google's own form and submission confirmation. An iframe load is never
// treated as proof of submission, and no private Sheet or credential is exposed.
export function ContactPage({ onWeChat }) {
  const formLinks = googleFormLinks(contactFormUrl);
  return (
    <section className="inquiry-page" aria-labelledby="inquiry-title">
      <div className="inquiry-intro">
        <h1 id="inquiry-title">
          Let’s talk
          <br /> <span>research.</span>
        </h1>
        <p>
          Tell us what you’re exploring.
          <br /> We’ll find where Blux can help.
        </p>
        <div className="inquiry-direct">
          <a href="mailto:contact@bluxlabs.com">
            contact@bluxlabs.com <ArrowIcon />
          </a>
          <button type="button" onClick={onWeChat}>
            Connect on WeChat <ArrowIcon />
          </button>
        </div>
        <section id="government-buyers" className="inquiry-gov" aria-labelledby="inquiry-gov-title">
          <p className="inquiry-gov-eyebrow">Procurement &amp; Registration</p>
          <h2 id="inquiry-gov-title">For government &amp; institutional buyers</h2>
          <p className="inquiry-gov-lead">
            Blux Inc. is registered in{' '}
            <a href="https://sam.gov/" target="_blank" rel="noopener noreferrer">
              SAM.gov
            </a>{' '}
            and is a small business under NAICS 334516.
          </p>
          <dl className="inquiry-gov-meta">
            <div>
              <dt>UEI</dt>
              <dd>SUR6V2YJJGW9</dd>
            </div>
            <div>
              <dt>CAGE</dt>
              <dd>294Z3</dd>
            </div>
            <div className="is-full">
              <dt>NAICS</dt>
              <dd>334516 — Analytical Laboratory Instrument Manufacturing</dd>
            </div>
            <div className="is-full">
              <dt>Payment</dt>
              <dd>Major credit cards, ACH, and wire</dd>
            </div>
          </dl>
          <div className="inquiry-gov-links">
            <a
              href="https://certifications.sba.gov/capabilities/SUR6V2YJJGW9"
              target="_blank"
              rel="noopener noreferrer"
            >
              Capability statement (PDF) <ArrowIcon />
            </a>
            <a
              href="https://search.certifications.sba.gov/profile/SUR6V2YJJGW9/294Z3"
              target="_blank"
              rel="noopener noreferrer"
            >
              SBA profile <ArrowIcon />
            </a>
          </div>
          <p className="inquiry-gov-contact">
            For quotes and vendor forms:{' '}
            <a href="mailto:contact@bluxlabs.com?subject=Quotes%20and%20Vendor%20Forms">contact@bluxlabs.com</a>
          </p>
        </section>
        <details className="inquiry-qr">
          <summary>Open this page on your phone</summary>
          <img src="/assets/contact/blux-contact-qr.svg" alt="Scan to open the Blux contact page" width="164" height="164" />
          <a href="/assets/contact/blux-contact-qr.png" download="Blux-Contact-QR.png">
            Download QR code
          </a>
        </details>
      </div>
      <div className="inquiry-panel">
        {formLinks ? (
          <>
            <div className="inquiry-form-bar">
              <span>Contact us</span>
              <a href={formLinks.direct} target="_blank" rel="noopener noreferrer">
                Open form in a new tab <ArrowIcon />
              </a>
            </div>
            <iframe
              className="inquiry-google-form"
              src={formLinks.embedded}
              title="Blux contact inquiry form"
              referrerPolicy="strict-origin-when-cross-origin"
            >
              Loading contact form…
            </iframe>
            <p className="inquiry-help">
              Form not loading?{' '}
              <a href={formLinks.direct} target="_blank" rel="noopener noreferrer">
                Open it directly
              </a>{' '}
              or <a href="mailto:contact@bluxlabs.com">email us</a>.
            </p>
          </>
        ) : (
          <div className="inquiry-pending">
            <h2>Contact us</h2>
            <p>
              Online submission is not available yet. Please email us your name, research area or facility, and how Blux can help.
            </p>
            <a className="inquiry-email-action" href="mailto:contact@bluxlabs.com">
              Email Blux <ArrowIcon />
            </a>
          </div>
        )}
        <p className="inquiry-privacy">
          We use your details to respond to your inquiry and keep track of our conversation.{' '}
          <a href="mailto:contact@bluxlabs.com?subject=Contact%20data%20request">Request an update or deletion</a>.
        </p>
      </div>
    </section>
  );
}

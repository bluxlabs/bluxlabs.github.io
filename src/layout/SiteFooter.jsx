import React from 'react';
import { PRODUCT_CATEGORIES } from '@/data/product-categories.js';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <a href="/" className="brand">
          <img src="/assets/logo.svg" alt="" />
          Blux
        </a>
        <p>
          Instruments first.
          <br />
          Then the interface.
        </p>
      </div>
      <div>
        <h2>Products</h2>
        <a href="/products/">Overview</a>
        {PRODUCT_CATEGORIES.map(cat => (
          <a href={`/products/?category=${cat.id}`} key={cat.id}>
            {cat.label}
          </a>
        ))}
        <a href="/configure/">Customize</a>
      </div>
      <div>
        <h2>About</h2>
        <a href="/about/">About Blux</a>
        <a href="/team/">Our Team</a>
        <a href="/events/cns-2027/">CNS 2027</a>
        <a href="/events/">All Events</a>
      </div>
      <div>
        <h2>Connect</h2>
        <a href="/contact/">Contact us</a>
        <a href="mailto:contact@bluxlabs.com">contact@bluxlabs.com</a>
        <a
          href="https://www.linkedin.com/company/blux-inc/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Blux Inc. on LinkedIn (opens in a new tab)"
        >
          <svg className="footer-social-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <rect x="1" y="1" width="18" height="18" rx="2" fill="currentColor" />
            <g fill="#081321">
              <circle cx="5.5" cy="5.5" r="1.25" />
              <path d="M4.25 8h2.5v8h-2.5zM8.5 8H11v1c.6-.85 1.35-1.2 2.35-1.2 2.25 0 2.65 1.5 2.65 3.45V16h-2.5v-4.2c0-1.1-.2-1.75-1.15-1.75S11 10.75 11 11.8V16H8.5z" />
            </g>
          </svg>
          LinkedIn
        </a>
        <a
          href="https://x.com/BluxInc"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Blux Inc. on X (Twitter) (opens in a new tab)"
        >
          <svg className="footer-social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
          </svg>
          X (Twitter)
        </a>
      </div>
      <div
        className="footer-bottom"
        style={{ flexWrap: 'wrap', alignItems: 'center', gap: '12px 24px' }}
      >
        <span
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '6px 16px',
          }}
        >
          <span>© {new Date().getFullYear()} Blux Inc. All rights reserved.</span>
          <a
            href="/contact/#government-buyers"
            title="SAM.gov & SBA small business registration (NAICS 334516)"
            style={{
              fontFamily: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
              letterSpacing: '0.03em',
            }}
          >
            UEI SUR6V2YJJGW9 · CAGE 294Z3
          </a>
        </span>
        <span
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '8px 20px',
          }}
        >
          <a href="/legal/privacy/">Privacy Policy</a>
          <a href="/legal/terms/">Terms &amp; RUO</a>
          <a href="#top">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}

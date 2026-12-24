import React from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { ChapterFacet } from '@/components/ChapterFacet.jsx';
import '@/styles/pages/configurator-soon.css';

const MILESTONES = [
  {
    tag: 'Catalog',
    title: 'Verified SKU & Accessory Matrix',
    detail: 'Finalizing part numbers, GRIN lens options, baseplates, and Witness co-recording bundles.',
  },
  {
    tag: 'Quotation',
    title: 'Automated Institutional PDF Quotes',
    detail: 'One-click formal quotes with Blux letterhead, SKU breakdown, and 30-day validity for grant procurement.',
  },
  {
    tag: 'Procurement',
    title: 'University PO & Zero-Fee Wire',
    detail: 'Direct institutional purchase order submission alongside card checkout for standard kits.',
  },
];

export function ConfiguratorComingSoon() {
  return (
    <section id="configure" className="section cfg-soon-page" aria-labelledby="cfg-soon-title">
      <div className="section-label">Customize // Under Construction</div>

      <div className="cfg-soon-hero">
        <ChapterFacet />
        <div className="cfg-soon-copy">
          <span className="cfg-soon-badge">
            <span className="cfg-soon-dot" aria-hidden="true" />
            Under Construction
          </span>
          <h1 id="cfg-soon-title">
            Customize Hardware
            <br />
            <span>&amp; Instant Quote.</span>
          </h1>
          <p className="cfg-soon-lead">
            Our interactive hardware selector and automated institutional PDF quotation page is currently under
            construction while we finalize the official product catalog and SKU pricing.
          </p>
          <p className="cfg-soon-sub">
            Need a formal quote, university PO, or hardware consultation right now? Reach our engineering team directly
            and we will prepare a quote for your lab.
          </p>
          <div className="cfg-soon-actions">
            <a className="cfg-soon-primary" href="/contact/">
              Request a Quote via Contact us <ArrowIcon />
            </a>
            <a className="cfg-soon-ghost" href="/products/">
              Browse Product Categories
            </a>
          </div>
          <p className="cfg-soon-email">
            Direct email: <a href="mailto:contact@bluxlabs.com">contact@bluxlabs.com</a>
          </p>
        </div>

        <figure className="cfg-soon-visual">
          <img
            src="/assets/store/configurator-under-construction.svg"
            alt="Blux hardware configurator and instant PDF quote blueprint — under construction."
            width="800"
            height="520"
            decoding="async"
          />
          <figcaption>
            Blux Hardware Configurator &amp; Institutional Quote — under construction while the official catalog is finalized.
          </figcaption>
        </figure>
      </div>

      <div className="cfg-soon-roadmap" aria-label="Upcoming capabilities">
        {MILESTONES.map(item => (
          <article className="cfg-soon-card" key={item.tag}>
            <span className="cfg-soon-index">◆ {item.tag}</span>
            <h2>{item.title}</h2>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

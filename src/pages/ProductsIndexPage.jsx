import React, { useState } from 'react';
import { Action } from '@/components/Action.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { ChapterFacet } from '@/components/ChapterFacet.jsx';
import { PRODUCT_CATEGORIES } from '@/data/product-categories.js';
import '@/styles/pages/products-index.css';

function initialCategoryId() {
  const param = new URLSearchParams(window.location.search).get('category');
  if (param && PRODUCT_CATEGORIES.some(c => c.id === param)) return param;
  return PRODUCT_CATEGORIES[0].id;
}

export function ProductsIndexPage() {
  const [catId, setCatId] = useState(initialCategoryId);
  const [subTab, setSubTab] = useState('all');

  const activeCategory = PRODUCT_CATEGORIES.find(c => c.id === catId) || PRODUCT_CATEGORIES[0];
  const visibleItems =
    subTab === 'all' ? activeCategory.items : activeCategory.items.filter(item => item.group === subTab);

  function selectCategory(id) {
    setCatId(id);
    setSubTab('all');
  }

  return (
    <section id="products" className="section cat-page">
      <div className="section-label">Products // Categories</div>

      <div className="cat-nav" role="tablist" aria-label="Product categories">
        {PRODUCT_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={activeCategory.id === cat.id}
            onClick={() => selectCategory(cat.id)}
          >
            <span className="cat-index">{cat.index}</span>
            <strong>{cat.label}</strong>
          </button>
        ))}
      </div>

      <div className="cat-hero">
        <ChapterFacet />
        <div className="cat-hero-copy">
          <p className="eyebrow">
            {activeCategory.index} / {activeCategory.label}
          </p>
          <h1>{activeCategory.headline}</h1>
          <p className="cat-hero-summary">{activeCategory.summary}</p>
          <div className="cat-hero-actions">
            <Action href={activeCategory.primaryCta.href}>
              {activeCategory.primaryCta.label} <span><ArrowIcon /></span>
            </Action>
          </div>
        </div>
        {activeCategory.heroImage ? (
          <figure className={`cat-hero-media ${activeCategory.heroLight ? 'is-light' : ''}`}>
            <img src={activeCategory.heroImage} alt={activeCategory.heroAlt} decoding="async" />
            <figcaption>{activeCategory.heroCaption}</figcaption>
          </figure>
        ) : (
          <div className="cat-workflow-preview" aria-label="Research workflow stages">
            {['01 Experimental files', '02 Context & metadata', '03 Processing pipelines', '04 Traceable outputs'].map(step => (
              <div key={step}>{step}</div>
            ))}
          </div>
        )}
      </div>

      <div className="cat-products">
        <div className="cat-products-bar">
          <h2>Products in {activeCategory.label}</h2>
          {activeCategory.subTabs.length > 1 && (
            <div className="cat-subtabs" role="tablist" aria-label={`Filter ${activeCategory.label}`}>
              {activeCategory.subTabs.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={subTab === tab.id}
                  onClick={() => setSubTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="cat-card-grid">
          {visibleItems.map(item => (
            <article className="cat-card" key={item.sku}>
              {item.image && (
                <a className={`cat-card-media ${item.lightBg ? 'is-light' : ''}`} href={item.primaryHref}>
                  <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                </a>
              )}
              <div className="cat-card-body">
                <span className="cat-sku">{item.sku}</span>
                <h3>{item.name}</h3>
                <p className="cat-tagline">{item.tagline}</p>
                <dl className="cat-micro-specs">
                  {item.specs.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="cat-card-actions">
                  <a className="cat-btn-primary" href={item.primaryHref}>
                    {item.primaryLabel} <ArrowIcon />
                  </a>
                  <a className="cat-btn-ghost" href={item.secondaryHref}>
                    {item.secondaryLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

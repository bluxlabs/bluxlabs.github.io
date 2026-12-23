import React, { useState } from 'react';
import { Breadcrumb } from '@/layout/Breadcrumb.jsx';
import { Action } from '@/components/Action.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { ProductExperience } from '@/features/products/ProductExperience.jsx';
import { WitnessSystemExperience } from '@/features/products/WitnessSystem.jsx';
import { topLevelProducts } from '@/data/products.js';
import { productUrl } from '@/lib/slug.js';

function MiniscopeDemo() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="miniscope-demo">
      <div className="demo-heading">
        <div>
          <p className="eyebrow">A closer look</p>
          <h2>Miniscope in motion.</h2>
        </div>
        <Action as="button" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
          {playing ? 'Stop animation' : 'Play reference demo'} <span aria-hidden="true">{playing ? 'Ⅱ' : '▷'}</span>
        </Action>
      </div>
      {playing && (
        <img
          src="/assets/products/miniscope-demo.gif"
          alt="Reference animation pairing a rotating Miniscope model with microscopy footage."
          width="512"
          height="245"
        />
      )}
      <figcaption>Reference demonstration of the instrument and imaging view.</figcaption>
    </figure>
  );
}

export function ProductDetailPage({ route }) {
  const product = route.params.product;
  return (
    <article className="detail-page product-detail product-story">
      <Breadcrumb category="Products" title={product.name} />
      {product.parent && (
        <nav className="witness-parent" aria-label="Witness product family">
          <a href="/products/witness-system/">Witness System</a>
          <span>/</span>
          <a href="/products/witness-engine/" aria-current={product.name === 'Witness Engine' ? 'page' : undefined}>
            Engine
          </a>
          <a href="/products/witness-rig/" aria-current={product.name === 'Witness Rig' ? 'page' : undefined}>
            Rig
          </a>
        </nav>
      )}
      {product.name === 'Witness System' ? (
        <WitnessSystemExperience />
      ) : (
        <ProductExperience product={product} Demo={product.name === 'Miniscope V4 Evo' ? MiniscopeDemo : null} />
      )}
      <div className="related">
        <p className="eyebrow">Explore more instruments &amp; software</p>
        {topLevelProducts
          .filter(item => item !== product && item.name !== product.parent)
          .map(item => (
            <a className="pointer-row" data-pointer-feedback="row" key={item.name} href={productUrl(item)}>
              {item.name}
              <span><ArrowIcon /></span>
            </a>
          ))}
      </div>
    </article>
  );
}

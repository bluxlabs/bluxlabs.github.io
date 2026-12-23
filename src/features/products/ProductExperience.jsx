import React from 'react';
import { Action } from '@/components/Action.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { ChapterNavigation } from '@/components/ChapterNavigation.jsx';
import { WorkflowExplorer } from '@/components/WorkflowExplorer.jsx';
import { WitnessLayers } from '@/features/products/WitnessSystem.jsx';
import { stories } from '@/data/product-stories.js';
import '@/styles/pages/product-experience.css';

export function ProductExperience({ product, Demo }) {
  const story = stories[product.name];

  return (
    <div className={`product-experience experience-${story.kind}`}>
      <section className="experience-hero">
        <div className="experience-intro">
          <p className="eyebrow">
            {story.label} / {product.stage}
          </p>
          <h1>{product.name}</h1>
          <h2>{story.headline}</h2>
          <p className="experience-deck">{story.intro}</p>
          <div className="experience-actions">
            <Action href="#workflow">
              Explore the workflow <span>↓</span>
            </Action>
            {product.name === 'Miniscope V4 Evo' && (
              <Action href="/configure/">
                Configure &amp; PDF Quote <span><ArrowIcon /></span>
              </Action>
            )}
            <Action href="/contact/">
              Discuss your research <span><ArrowIcon /></span>
            </Action>
          </div>
        </div>
        {product.media ? (
          <figure className="experience-media">
            <a
              className="observation-window"
              data-pointer-feedback="image"
              href={product.media.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open image: ${product.media.alt}`}
            >
              <img src={product.media.src} alt={product.media.alt} decoding="async" />
            </a>
            <figcaption>{product.media.caption}</figcaption>
          </figure>
        ) : (
          <div
            className="agent-diagram"
            aria-label="Workflow illustration: experimental files, context, processing tools, traceable outputs"
          >
            <p className="eyebrow">Workflow illustration</p>
            {['Experimental files', 'Experimental context', 'Processing tools', 'Traceable outputs'].map((label, i) => (
              <div className="agent-node" key={label}>
                <span>0{i + 1}</span>
                <strong>{label}</strong>
                {i < 3 && (
                  <span className="agent-connector" aria-hidden="true">
                    ↓
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
      <ChapterNavigation hasDemo={Boolean(Demo)} hasHardware={product.name === 'Witness Rig'} />
      <section id="research-context" className="research-context">
        <p className="eyebrow">The research question</p>
        <h2>{story.question}</h2>
        <p>{story.context}</p>
      </section>
      <section id="workflow" className="workflow-section">
        <div className="workflow-heading">
          <p className="eyebrow">In the experiment</p>
          <h2>{story.kind === 'arena' ? 'Configure around your task.' : 'A clearer path through the work.'}</h2>
          <p>
            {story.kind === 'imaging'
              ? 'The planned recording workflow.'
              : story.kind === 'arena'
                ? 'Three parts of the configurable platform.'
                : 'Explore the workflow, one step at a time.'}
          </p>
        </div>
        <WorkflowExplorer story={story} />
      </section>
      {Demo && (
        <section id="demonstration" className="product-demonstration">
          <Demo />
        </section>
      )}
      {product.name === 'Witness Rig' && <WitnessLayers detailed />}
      <section className="product-difference">
        <div>
          <p className="eyebrow">The approach</p>
          <h2>{story.difference}</h2>
        </div>
        <div className="comparison">
          <div>
            <span>Compared with</span>
            <p>{story.comparison}</p>
          </div>
          <div>
            <span>Blux’s approach</span>
            <p>{story.approach}</p>
          </div>
        </div>
      </section>
      <section id="development" className="development-note">
        <span className="stage">{product.stage}</span>
        <div>
          <h2>Where we are today.</h2>
          <p>{story.stage}</p>
        </div>
      </section>
      <section className="product-inquiry">
        <p className="eyebrow">Your next experiment</p>
        <h2>{story.cta}</h2>
        <p>{story.prompt}</p>
        <Action href="/contact/">
          Talk with Blux <span><ArrowIcon /></span>
        </Action>
      </section>
    </div>
  );
}

import React from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';

// One navigation link shared by the desktop polygon facets and mobile cards.
export function FacetLink({
  item,
  index,
  visible,
  mobile = false,
  clipPath,
  labelStyle,
  opacity = 1,
}) {
  const title = item.id === 'team' ? 'Team' : item.id === 'contact' ? 'Contact' : item.title;
  const description = item.id === 'contact' ? item.title : item.text;

  const inner = (
    <>
      <span className="facet-link-index" aria-hidden="true">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span className="facet-link-rule" />
      </span>
      <div className="facet-link-heading">
        <h2>{title}</h2>
        <span className="facet-link-arrow" aria-hidden="true">
          <ArrowIcon />
        </span>
      </div>
      <p>{description}</p>
    </>
  );

  if (clipPath && !mobile) {
    return (
      <a
        className={`facet-link facet-link-${item.id} facet-link-polygon`}
        href={`/${item.id}/`}
        data-facet-entry={item.id}
        tabIndex={visible ? 0 : -1}
        style={{
          clipPath,
          WebkitClipPath: clipPath,
          visibility: opacity > 0.02 ? 'visible' : 'hidden',
          pointerEvents: visible ? 'auto' : 'none',
        }}
      >
        <div className="facet-link-content" style={{ ...labelStyle, opacity }}>
          {inner}
        </div>
      </a>
    );
  }

  return (
    <a
      className={`facet-link facet-link-${item.id}${mobile ? ' facet-link-mobile' : ''}`}
      href={`/${item.id}/`}
      data-facet-entry={item.id}
      tabIndex={visible ? 0 : -1}
    >
      {inner}
    </a>
  );
}

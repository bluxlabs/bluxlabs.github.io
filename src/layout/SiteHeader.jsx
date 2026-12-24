import React, { useEffect, useRef, useState } from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { PRODUCT_CATEGORIES } from '@/data/product-categories.js';

function ChevronIcon() {
  return (
    <span className="nav-chevron" aria-hidden="true">
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
        <path d="M1.25 1.25L5 4.75L8.75 1.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function SiteHeader({ menu, setMenu, category, isHome = false }) {
  const headerRef = useRef(null);
  const retractedRef = useRef(false);
  const [retracted, setRetracted] = useState(false);

  const updateRetracted = next => {
    if (retractedRef.current === next) return;
    retractedRef.current = next;
    setRetracted(next);
  };

  useEffect(() => {
    const dismiss = event => {
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      if (event.type === 'pointerdown' && headerRef.current?.contains(event.target)) return;
      headerRef.current?.querySelectorAll('details[open]').forEach(el => {
        el.open = false;
      });
      setMenu(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', dismiss);
    };
  }, [setMenu]);

  // On the desktop homepage, keep the fixed header visible at the very top and once scrolled
  // down to the product showcase below, while smoothly retracting it over the unfolded geometric prism.
  useEffect(() => {
    if (!isHome) {
      updateRetracted(false);
      return undefined;
    }

    let frame = 0;
    let spatialBottomAbs = 0;
    const measureSpatial = () => {
      const spatial = document.querySelector('.spatial-opening');
      if (!spatial) {
        spatialBottomAbs = 0;
        return;
      }
      spatialBottomAbs = spatial.getBoundingClientRect().bottom + window.scrollY;
    };

    const evaluate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (window.innerWidth <= 800 || menu || !spatialBottomAbs) {
          updateRetracted(false);
          return;
        }
        const hasOpenDropdown = Boolean(headerRef.current?.querySelector('details[open]'));
        const hasFocusInside = Boolean(headerRef.current?.matches(':focus-within'));
        if (hasOpenDropdown || hasFocusInside) {
          updateRetracted(false);
          return;
        }
        const y = window.scrollY;
        const atTop = y <= 40;
        const pastSpatial = spatialBottomAbs - y <= 120;
        updateRetracted(!atTop && !pastSpatial);
      });
    };

    const onResize = () => {
      measureSpatial();
      evaluate();
    };

    measureSpatial();
    evaluate();
    window.addEventListener('scroll', evaluate, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', evaluate);
      window.removeEventListener('resize', onResize);
    };
  }, [isHome, menu]);

  const closeSiblings = event => {
    const current = event.currentTarget;
    if (!current.open) return;
    headerRef.current?.querySelectorAll('details[open]').forEach(el => {
      if (el !== current) el.open = false;
    });
  };

  return (
    <header className={`site-header${retracted ? ' is-retracted' : ''}`} ref={headerRef}>
      <a href="/" className="brand" aria-label="Blux home">
        <img src="/assets/logo.svg" alt="" />
        Blux
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-controls="site-navigation"
        onClick={() => setMenu(!menu)}
        aria-expanded={menu}
      >
        {menu ? 'Close' : 'Menu'}
      </button>
      <nav id="site-navigation" className={menu ? 'open' : ''} aria-label="Main navigation">
        <details
          name="primary-navigation"
          className="nav-group"
          onToggle={closeSiblings}
          onKeyDown={e => {
            if (e.key === 'Escape') e.currentTarget.open = false;
          }}
        >
          <summary className={category === 'products' ? 'active' : ''}>
            Products <ChevronIcon />
          </summary>
          <div className="nav-panel">
            <a className="pointer-row" data-pointer-feedback="row" href="/products/">
              All product categories <span><ArrowIcon /></span>
            </a>
            {PRODUCT_CATEGORIES.map(cat => (
              <a className="pointer-row" data-pointer-feedback="row" key={cat.id} href={`/products/?category=${cat.id}`}>
                {cat.label}
                <small>{cat.highlights.join(' · ')}</small>
              </a>
            ))}
          </div>
        </details>

        <a href="/configure/" aria-current={category === 'configure' ? 'page' : undefined}>
          Customize
        </a>

        <details
          name="primary-navigation"
          className="nav-group"
          onToggle={closeSiblings}
          onKeyDown={e => {
            if (e.key === 'Escape') e.currentTarget.open = false;
          }}
        >
          <summary className={['about', 'team'].includes(category) ? 'active' : ''}>
            About <ChevronIcon />
          </summary>
          <div className="nav-panel">
            <a className="pointer-row" data-pointer-feedback="row" href="/about/">
              About Blux<small>Mission and approach</small>
            </a>
            <a className="pointer-row" data-pointer-feedback="row" href="/team/">
              Our Team<small>Profiles &amp; personal statements</small>
            </a>
          </div>
        </details>

        <details
          name="primary-navigation"
          className="nav-group"
          onToggle={closeSiblings}
          onKeyDown={e => {
            if (e.key === 'Escape') e.currentTarget.open = false;
          }}
        >
          <summary className={category === 'events' ? 'active' : ''}>
            Events <ChevronIcon />
          </summary>
          <div className="nav-panel">
            <a className="pointer-row" data-pointer-feedback="row" href="/events/cns-2027/">
              CNS 2027<small>Upcoming conference showcase</small>
            </a>
            <a className="pointer-row" data-pointer-feedback="row" href="/events/">
              All Events<small>Schedule &amp; SfN 2026 archive</small>
            </a>
          </div>
        </details>

        <a href="/contact/" aria-current={category === 'contact' ? 'page' : undefined}>
          Contact us <ArrowIcon />
        </a>
      </nav>
    </header>
  );
}

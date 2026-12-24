import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Action } from '@/components/Action.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { FacetLink } from '@/components/FacetLink.jsx';
import { DesktopFacetLight, FacetLight, FacetLightDefinitions } from '@/components/FacetLight.jsx';
import brandFacets from '@/data/brand-facets.json';
import { PRODUCT_CATEGORIES } from '@/data/product-categories.js';
import '@/styles/pages/facet-navigation.css';
import '@/styles/pages/facet-light.css';
import '@/styles/pages/home-categories.css';

const navigationFacets = [
  { id: 'products', title: 'Products', text: 'Tools around the experiment.', points: [[0, 643], [784, 269], [102, 1030]], color: '#0b192c', box: [80, 710, 170, 130] },
  { id: 'team', title: 'Team members', text: 'Different disciplines. Shared questions.', points: [[102, 1030], [453.31, 638], [588, 1097]], color: '#0b192b', box: [305, 845, 172, 130] },
  { id: 'events', title: 'Events', text: 'CNS 2027 & lab showcases.', points: [[784, 269], [1122, 960], [1018, 1354]], color: '#0b192b', box: [960, 915, 130, 130] },
  { id: 'about', title: 'About', text: 'Our mission and direction.', points: [[691, 737], [1018, 1354], [588, 1097]], color: '#1b427e', box: [685, 1010, 140, 130] },
  { id: 'contact', title: 'Bring us your experiment.', text: 'Let’s accelerate brain research.', points: [[0, 1013], [1018, 1354], [0, 1402]], color: '#0a1728', box: [80, 1200, 340, 150] },
];

const clamp = value => Math.max(0, Math.min(1, value));

function affine(src, dst) {
  const [p, q, r] = src;
  const den = (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]);
  const values = [];
  for (let k = 0; k < 2; k++) {
    const a = ((dst[1][k] - dst[0][k]) * (r[1] - p[1]) - (dst[2][k] - dst[0][k]) * (q[1] - p[1])) / den;
    const b = ((dst[2][k] - dst[0][k]) * (q[0] - p[0]) - (dst[1][k] - dst[0][k]) * (r[0] - p[0])) / den;
    values.push([a, b, dst[0][k] - a * p[0] - b * p[1]]);
  }
  return `matrix(${values[0][0]} ${values[1][0]} ${values[0][1]} ${values[1][1]} ${values[0][2]} ${values[1][2]})`;
}

// Precompute static logo origins, final transforms, clip paths, and JSON point payloads once at module load
const LOGO_SCALE = 82 / 1000;
const LOGO_OFFSET_Y = 222 + (95 - 82 * 1.1547) / 2;

const FACET_PRECOMPUTED = navigationFacets.map((item, i) => {
  const source = brandFacets[i];
  const origin = source.basis.map(([x, y]) => [743 + x * LOGO_SCALE, LOGO_OFFSET_Y + y * LOGO_SCALE]);
  const clipPath = `polygon(${item.points
    .map(([x, y]) => `${((x / 1122) * 100).toFixed(4)}% ${((y / 1402) * 100).toFixed(4)}%`)
    .join(', ')})`;
  return {
    item,
    source,
    origin,
    clipPath,
    finalTransform: affine(source.basis, item.points),
    originTransform: affine(source.basis, origin),
    finalPointsJson: JSON.stringify(item.points),
    labelStyle: {
      left: `calc(${(item.box[0] / 1122) * 100}% + var(--facet-shift-x, 0%))`,
      top: `calc(${(item.box[1] / 1402) * 100}% + var(--facet-shift-y, 0%))`,
      width: `${(item.box[2] / 1122) * 100}%`,
    },
  };
});

// Build a deterministic self-similar hexagonal + equilateral triangular tessellation
// anchored at the Blux prism origin V0 (784, 269) merged into minimal SVG <path> elements.
function buildSelfSimilarHexTriLattice() {
  const originX = 784;
  const originY = 269;
  const R = 164;
  const dx = Math.sqrt(3) * R;
  const dy = 1.5 * R;

  const macroEdges = [];
  const subEdges = [];
  const microEdges = [];
  const shardPaths = [];
  const seenMacro = new Set();

  const fmt = n => Number(n.toFixed(1));
  const addMacroEdge = (a, b) => {
    const k1 = `${Math.round(a[0] * 10)},${Math.round(a[1] * 10)}`;
    const k2 = `${Math.round(b[0] * 10)},${Math.round(b[1] * 10)}`;
    const key = k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
    if (seenMacro.has(key)) return;
    seenMacro.add(key);
    macroEdges.push(`M${fmt(a[0])},${fmt(a[1])}L${fmt(b[0])},${fmt(b[1])}`);
  };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const triPath = (a, b, c) =>
    `M${fmt(a[0])},${fmt(a[1])}L${fmt(b[0])},${fmt(b[1])}L${fmt(c[0])},${fmt(c[1])}Z`;

  for (let r = -1; r <= 6; r++) {
    for (let q = -4; q <= 2; q++) {
      const cx = originX + q * dx + (r & 1 ? dx / 2 : 0);
      const cy = originY + r * dy;
      if (cx < -R * 1.2 || cx > 1122 + R * 1.2 || cy < -R * 1.2 || cy > 1402 + R * 1.2) continue;

      const center = [cx, cy];
      const verts = Array.from({ length: 6 }, (_, k) => {
        const angle = ((-90 + k * 60) * Math.PI) / 180;
        return [cx + R * Math.cos(angle), cy + R * Math.sin(angle)];
      });

      const distV0 = Math.hypot(cx - 784, cy - 269);
      const distV2 = Math.hypot(cx - 691, cy - 737);
      const distV5 = Math.hypot(cx - 1018, cy - 1354);
      const hasSubdivision = (Math.abs(q) + Math.abs(r)) % 2 === 0 || distV0 < 300 || distV2 < 260 || distV5 < 260;
      const hasMicro = distV0 < 10 || (q === 0 && r === 2);

      for (let k = 0; k < 6; k++) {
        const v1 = verts[k];
        const v2 = verts[(k + 1) % 6];
        addMacroEdge(v1, v2);
        addMacroEdge(center, v1);

        if (hasSubdivision) {
          const m1 = mid(center, v1);
          const m2 = mid(v1, v2);
          const m3 = mid(v2, center);
          const tp = triPath(m1, m2, m3);
          subEdges.push(tp);

          if ((k + Math.abs(q) + Math.abs(r)) % 3 === 0) {
            shardPaths.push(tp);
          }

          if (hasMicro) {
            const mm1 = mid(center, m1);
            const mm2 = mid(m1, m3);
            const mm3 = mid(m3, center);
            microEdges.push(triPath(mm1, mm2, mm3));
          }
        }
      }
    }
  }

  return {
    macroPath: macroEdges.join(''),
    subPath: subEdges.join(''),
    microPath: microEdges.join(''),
    shardPath: shardPaths.join(''),
  };
}

const HEX_TRI_LATTICE = buildSelfSimilarHexTriLattice();

// 100% GPU-composited light streaks (CSS transform: translate3d) + radial vertex blooms (CSS opacity)
// Zero SVG stroke-dashoffset software rasterization!
const INTERIOR_VERTEX_KEYS = new Set([
  '784,269',
  '453.31,638',
  '691,737',
  '102,1030',
  '588,1097',
  '1018,1354',
]);

const BEAM_LEN = 220; // physical streak length in 1122x1402 viewBox units

const PULSE_SPECS = [
  {
    id: 'a',
    duration: 7.5,
    delay: 0,
    opacity: 0.85,
    points: [[0, 643], [784, 269], [691, 737], [1018, 1354]],
  },
  {
    id: 'b',
    duration: 9.5,
    delay: -3.2,
    opacity: 0.78,
    points: [[784, 269], [453.31, 638], [102, 1030], [588, 1097], [1018, 1354]],
  },
  {
    id: 'c',
    duration: 11.0,
    delay: -6.4,
    opacity: 0.68,
    points: [[784, 269], [1122, 960], [1018, 1354], [0, 1402]],
  },
];

// Build exact GPU-composited segment tracks and synchronized vertex blooms
const GPU_PULSES = (() => {
  const tracks = [];
  const flares = [];

  for (const spec of PULSE_SPECS) {
    const cum = [0];
    for (let i = 1; i < spec.points.length; i++) {
      const [x0, y0] = spec.points[i - 1];
      const [x1, y1] = spec.points[i];
      cum.push(cum[i - 1] + Math.hypot(x1 - x0, y1 - y0));
    }
    const totalLen = cum[cum.length - 1] || 1;
    const span = totalLen + BEAM_LEN * 1.65;

    for (let i = 0; i < spec.points.length - 1; i++) {
      const [x0, y0] = spec.points[i];
      const [x1, y1] = spec.points[i + 1];
      const dx = x1 - x0;
      const dy = y1 - y0;
      const segLen = Math.hypot(dx, dy);
      const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
      const d0 = cum[i];
      const fromOffsetPct = -((d0 + BEAM_LEN) / segLen) * 100;
      const runnerWidthPct = (span / segLen) * 100;
      const streakWidthPct = (BEAM_LEN / span) * 100;

      tracks.push({
        id: `${spec.id}-seg-${i}`,
        trackStyle: {
          left: `${((x0 / 1122) * 100).toFixed(4)}%`,
          top: `${((y0 / 1402) * 100).toFixed(4)}%`,
          width: `${((segLen / 1122) * 100).toFixed(4)}%`,
          transform: `rotate(${angleDeg.toFixed(4)}deg)`,
          opacity: spec.opacity,
        },
        runnerStyle: {
          left: `${fromOffsetPct.toFixed(3)}%`,
          width: `${runnerWidthPct.toFixed(3)}%`,
          animationDuration: `${spec.duration}s`,
          animationDelay: `${spec.delay}s`,
        },
        streakStyle: {
          width: `${streakWidthPct.toFixed(3)}%`,
        },
      });
    }

    spec.points.forEach(([x, y], idx) => {
      const key = `${x},${y}`;
      if (!INTERIOR_VERTEX_KEYS.has(key)) return;
      const uHit = (cum[idx] + BEAM_LEN * 0.5) / span;
      // Keyframe peak sits at 4.8% of cycle
      let flareDelay = spec.delay + (uHit - 0.048) * spec.duration;
      while (flareDelay > 0) flareDelay -= spec.duration;
      while (flareDelay <= -spec.duration) flareDelay += spec.duration;
      flares.push({
        id: `${spec.id}-v-${idx}`,
        primary: key === '784,269' || key === '691,737' || key === '1018,1354',
        style: {
          left: `${((x / 1122) * 100).toFixed(4)}%`,
          top: `${((y / 1402) * 100).toFixed(4)}%`,
          animationDuration: `${spec.duration}s`,
          animationDelay: `${flareDelay.toFixed(3)}s`,
        },
      });
    });
  }

  return { tracks, flares };
})();

// Single merged static SVG (self-similar hex-tri lattice + static manifold triangles) — rasterized once & cached!
const StaticBackdrop = memo(function StaticBackdrop() {
  return (
    <svg className="spatial-art static-backdrop" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="hex-lattice-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4ecbf7" stopOpacity="0.18" />
          <stop offset="55%" stopColor="#1b6cb8" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#081321" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="784" cy="269" r="340" fill="url(#hex-lattice-glow)" />
      <circle cx="1018" cy="1354" r="280" fill="url(#hex-lattice-glow)" opacity="0.65" />
      <path d={HEX_TRI_LATTICE.shardPath} fill="#4dc8f5" fillOpacity="0.036" />
      <path d={HEX_TRI_LATTICE.macroPath} fill="none" stroke="#4db8e6" strokeWidth="0.65" strokeOpacity="0.12" />
      <path d={HEX_TRI_LATTICE.subPath} fill="none" stroke="#6ad6fa" strokeWidth="0.55" strokeOpacity="0.14" />
      <path d={HEX_TRI_LATTICE.microPath} fill="none" stroke="#92e4ff" strokeWidth="0.55" strokeOpacity="0.18" />
      <g stroke="#294b79" strokeWidth=".65" strokeLinejoin="round">
        <polygon fill="#0d2647" fillOpacity="0.82" points="784,269 453.31,638 691,737" />
        <polygon fill="#15325b" fillOpacity="0.82" points="102,1030 588,1097 573,1150" />
        <polygon fill="#102849" fillOpacity="0.82" points="588,1097 1018,1354 573,1150" />
        <path fill="none" d="M784 269L1122 960L1018 1354L1122 1402M453.31 638L102 1030L0 1013" />
      </g>
    </svg>
  );
});

// Pure GPU-composited light streaks + vertex optical blooms (ZERO var() in keyframes -> 100% CC thread!)
const GpuLightField = memo(function GpuLightField({ paused }) {
  return (
    <div className={`spatial-art topo-field${paused ? ' is-paused' : ''}`} aria-hidden="true">
      {GPU_PULSES.tracks.map(track => (
        <div key={track.id} className="topo-track" style={track.trackStyle}>
          <span className="topo-runner" style={track.runnerStyle}>
            <span className="topo-streak" style={track.streakStyle} />
          </span>
        </div>
      ))}
      {GPU_PULSES.flares.map(flare => (
        <span
          key={flare.id}
          className={`topo-vertex-bloom${flare.primary ? ' is-primary' : ''}`}
          style={flare.style}
        />
      ))}
    </div>
  );
});

function SpatialOpening() {
  const sectionRef = useRef(null);
  const pathRefs = useRef([]);
  const linkRefs = useRef([]);
  const contentRefs = useRef([]);
  const lightSlotRefs = useRef({});
  const logoRef = useRef(null);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [offscreen, setOffscreen] = useState(false);

  const handleLightChange = useCallback((id, lit) => {
    const slot = lightSlotRefs.current[id];
    if (slot) slot.classList.toggle('is-lit', lit);
  }, []);

  // Pause CSS compositor animations automatically once the opening canvas is scrolled offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      entries => {
        setOffscreen(!entries[0]?.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Drive unfolding transforms via direct DOM refs in rAF -> ZERO React re-renders during scroll!
  useEffect(() => {
    let frame = 0;
    let lastProgress = -1;
    let lastHintUnfold = -1;
    let lastLogoOp = -1;
    let cachedWidth = sectionRef.current?.clientWidth || 1122;
    let cachedTopOffset = sectionRef.current ? sectionRef.current.getBoundingClientRect().top + window.scrollY : 0;
    const facetRawCache = new Array(FACET_PRECOMPUTED.length).fill(-1);
    const facetVisCache = new Array(FACET_PRECOMPUTED.length).fill(null);
    const media = matchMedia('(prefers-reduced-motion: reduce)');

    const measureGeometry = () => {
      if (!sectionRef.current) return;
      cachedWidth = sectionRef.current.clientWidth || 1122;
      cachedTopOffset = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    };

    const applyProgress = p => {
      if (Math.abs(p - lastProgress) < 0.0004) return;
      lastProgress = p;

      const hintUnfold = p >= 0.2 ? 0.2 : p;
      if (sectionRef.current && Math.abs(hintUnfold - lastHintUnfold) > 0.001) {
        lastHintUnfold = hintUnfold;
        sectionRef.current.style.setProperty('--unfold', hintUnfold.toFixed(3));
      }
      if (logoRef.current) {
        const logoOp = reduced ? 0 : clamp(1 - p * 7);
        if (Math.abs(logoOp - lastLogoOp) > 0.001) {
          lastLogoOp = logoOp;
          logoRef.current.setAttribute('opacity', String(logoOp));
        }
      }

      const pathOpacity = reduced ? 1 : clamp(p * 9);
      for (let i = 0; i < FACET_PRECOMPUTED.length; i++) {
        const entry = FACET_PRECOMPUTED[i];
        const raw = reduced ? 1 : clamp((p - i * 0.025) / 0.52);

        if (raw === facetRawCache[i]) continue;
        facetRawCache[i] = raw;

        const pathEl = pathRefs.current[i];
        if (pathEl) {
          if (raw >= 1) {
            pathEl.setAttribute('transform', entry.finalTransform);
          } else if (raw <= 0) {
            pathEl.setAttribute('transform', entry.originTransform);
          } else {
            const t = raw * raw * (3 - 2 * raw);
            const target = entry.item.points.map((pt, j) =>
              pt.map((v, k) => entry.origin[j][k] + (v - entry.origin[j][k]) * t)
            );
            pathEl.setAttribute('transform', affine(entry.source.basis, target));
          }
          pathEl.setAttribute('opacity', String(pathOpacity));
        }

        const labelOpacity = reduced ? 1 : clamp((raw - 0.94) * 18);
        const isVisible = labelOpacity > 0.9;
        const linkEl = linkRefs.current[i];
        const contentEl = contentRefs.current[i];
        if (linkEl && facetVisCache[i] !== isVisible) {
          facetVisCache[i] = isVisible;
          linkEl.style.pointerEvents = isVisible ? 'auto' : 'none';
          linkEl.tabIndex = isVisible ? 0 : -1;
        }
        if (linkEl) {
          linkEl.style.visibility = labelOpacity > 0.02 ? 'visible' : 'hidden';
        }
        if (contentEl) {
          contentEl.style.opacity = String(labelOpacity);
        }
      }
    };

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next = reduced ? 1 : clamp((window.scrollY - cachedTopOffset) / (cachedWidth * 0.62));
        applyProgress(next);
      });
    };

    const onResize = () => {
      measureGeometry();
      update();
    };
    const onReduceChange = () => setReduced(media.matches);
    measureGeometry();
    update();
    media.addEventListener('change', onReduceChange);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener('change', onReduceChange);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
    };
  }, [reduced]);

  return (
    <section
      className="spatial-opening"
      style={{ '--unfold': reduced ? 1 : 0 }}
      ref={sectionRef}
      aria-label="Blux introduction"
    >
      <StaticBackdrop />
      <svg className="spatial-art moving-facets" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
        {FACET_PRECOMPUTED.map(({ item, source, originTransform, finalTransform, finalPointsJson }, i) => (
          <g key={item.id} data-facet={item.id} data-facet-points={finalPointsJson}>
            <path
              ref={el => {
                pathRefs.current[i] = el;
              }}
              opacity={reduced ? 1 : 0}
              d={source.d}
              transform={reduced ? finalTransform : originTransform}
              fill={item.color}
              fillOpacity="0.8"
              stroke="#294b79"
              strokeWidth=".7"
              strokeLinejoin="round"
            />
          </g>
        ))}
      </svg>
      {FACET_PRECOMPUTED.map(({ item, source, finalTransform }) => (
        <DesktopFacetLight
          key={item.id}
          ref={el => {
            lightSlotRefs.current[item.id] = el;
          }}
          item={item}
          source={source}
          transform={finalTransform}
        />
      ))}
      <GpuLightField paused={offscreen || reduced} />
      {/* Opaque white paper & cobalt brand prism layered above pulses so zero SVG <mask> is needed */}
      <svg className="spatial-art hero-prisms" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
        <polygon className="desktop-paper" fill="#f5f6f8" points="0,64 784,269 0,643" />
        <polygon fill="#245dc3" points="784,269 1122,17 1122,577" />
        <image
          ref={logoRef}
          href="/assets/logo.svg"
          x="743"
          y="222"
          width="82"
          height="95"
          opacity={reduced ? 0 : 1}
        />
      </svg>
      <nav className="facet-navigation" aria-label="Explore Blux">
        {FACET_PRECOMPUTED.map(({ item, clipPath, labelStyle }, i) => (
          <FacetLink
            key={item.id}
            ref={el => {
              linkRefs.current[i] = el;
            }}
            contentRef={el => {
              contentRefs.current[i] = el;
            }}
            item={item}
            index={i}
            visible={reduced}
            opacity={reduced ? 1 : 0}
            clipPath={clipPath}
            labelStyle={labelStyle}
            onLightChange={handleLightChange}
          />
        ))}
      </nav>
      <div className="spatial-slogan">
        <h1>
          Instruments
          <br />
          first.
          <br />
          Then the
          <br />
          interface.
        </h1>
        <p>
          Instruments and software for studying
          <br />
          brain activity and behavior.
        </p>
        <Action className="dark" href="/products/">
          Explore our work <span><ArrowIcon /></span>
        </Action>
      </div>
      <aside className="spatial-aside">
        <p className="eyebrow">
          Research expands
          <br />
          what’s human
        </p>
        <p>
          Better instruments
          <br />
          for deeper questions.
        </p>
      </aside>
    </section>
  );
}

function MobileSpatialOpening() {
  const ref = useRef(null);
  const [scroll, setScroll] = useState({ y: 0, height: 800, width: 390, reduced: false });

  useEffect(() => {
    let frame = 0;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!ref.current) return;
        const nextY = -ref.current.getBoundingClientRect().top;
        setScroll(prev => {
          if (Math.abs(prev.y - nextY) < 1 && prev.reduced === media.matches) return prev;
          return {
            y: nextY,
            height: innerHeight,
            width: ref.current.clientWidth,
            reduced: media.matches,
          };
        });
      });
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    media.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
      media.removeEventListener('change', update);
    };
  }, []);

  const scale = (scroll.width || 390) / 390;
  return (
    <section ref={ref} className="mobile-spatial-opening" aria-label="Blux introduction">
      <svg viewBox="0 0 390 2480" className="mobile-spatial-canvas">
        <FacetLightDefinitions id="facet-light-mobile" />
        <polygon fill="#245dc3" points="330,210 390,85 390,680" />
        <polygon fill="#f5f6f8" points="0,76 330,210 0,720" />
        <path d="M330 210L390 680L0 1030L390 1380L0 1730L390 2080L0 2430" fill="none" stroke="#2d5180" strokeWidth=".8" />
        <image href="/assets/logo.svg" x="306" y="182" width="48" height="56" opacity={scroll.reduced ? 0 : clamp(1 - scroll.y / 220)} />
        {navigationFacets.map((item, i) => {
          const y = 480 + i * 350;
          const right = i % 2 === 1;
          const raw = scroll.reduced
            ? 1
            : clamp(Math.min(scroll.y / (240 * scale), (scroll.y + scroll.height * 0.78 - y * scale) / (240 * scale)));
          const t = raw * raw * (3 - 2 * raw);
          const source = brandFacets[i];
          const origin = source.basis.map(([x, z]) => [
            306 + x * (48 / 1000),
            182 + (56 - 48 * 1.1547) / 2 + z * (48 / 1000),
          ]);
          const points = right ? [[390, y], [0, y + 180], [390, y + 500]] : [[0, y], [390, y + 180], [0, y + 500]];
          const target = points.map((p, j) => p.map((v, k) => origin[j][k] + (v - origin[j][k]) * t));
          const opacity = scroll.reduced ? 1 : clamp((raw - 0.72) / 0.28);
          return (
            <g key={item.id} data-mobile-facet={item.id} data-facet-points={JSON.stringify(target)}>
              <path
                d={source.d}
                transform={affine(source.basis, target)}
                opacity={scroll.reduced ? 1 : clamp(scroll.y / 60)}
                fill={['#10243d', '#153968', '#10283f', '#1b427e', '#112b49'][i]}
                stroke="#426797"
                strokeWidth=".8"
              />
              <FacetLight shape={source.d} transform={affine(source.basis, target)} gradient="facet-light-mobile" />
              <foreignObject
                x={right ? 172 : 28}
                y={y + 168}
                width="190"
                height="156"
                opacity={opacity}
                style={{ visibility: opacity > 0.01 ? 'visible' : 'hidden', pointerEvents: opacity > 0.95 ? 'auto' : 'none' }}
              >
                <FacetLink item={item} index={i} visible={opacity > 0.95} mobile />
              </foreignObject>
            </g>
          );
        })}
      </svg>
      <div className="mobile-spatial-slogan">
        <h1>
          Instruments
          <br />
          first.
          <br />
          Then the
          <br />
          interface.
        </h1>
        <p>Instruments and software for studying brain activity and behavior.</p>
        <Action className="dark" href="/products/">
          Explore our work <ArrowIcon />
        </Action>
      </div>
    </section>
  );
}

export function HomePage() {
  const [isMobile, setIsMobile] = useState(() => matchMedia('(max-width: 800px)').matches);

  useEffect(() => {
    const mq = matchMedia('(max-width: 800px)');
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      {isMobile ? <MobileSpatialOpening /> : <SpatialOpening />}
      <nav className="mobile-directory" aria-label="Explore Blux">
        {navigationFacets.map(facet => (
          <a className="reveal" href={`/${facet.id}/`} key={facet.id}>
            <span aria-hidden="true">◆</span>
            {facet.id === 'team' ? 'Team' : facet.id[0].toUpperCase() + facet.id.slice(1)}
            <span><ArrowIcon /></span>
          </a>
        ))}
      </nav>
      <section className="home-catalog" aria-labelledby="home-catalog-title">
        <div className="home-catalog-head">
          <div>
            <p className="eyebrow">What we build // Product categories</p>
            <h2 id="home-catalog-title">
              Instruments &amp; software
              <br />
              <span>ready for the lab.</span>
            </h2>
          </div>
          <div className="home-catalog-links">
            <Action href="/products/">
              All product categories <span><ArrowIcon /></span>
            </Action>
          </div>
        </div>

        <div className="home-cat-grid">
          {PRODUCT_CATEGORIES.map(cat => (
            <article className="home-cat-card" key={cat.id}>
              <a
                className={`home-cat-media home-cat-media-${cat.id} ${cat.heroLight ? 'is-light' : ''}`}
                href={`/products/?category=${cat.id}`}
                aria-label={`Explore ${cat.label}`}
              >
                {cat.heroImage ? (
                  <img src={cat.heroImage} alt={cat.heroAlt} loading="lazy" decoding="async" />
                ) : (
                  <div className="home-cat-workflow" aria-hidden="true">
                    <span>Experimental files &amp; metadata</span>
                    <span>Automated processing pipelines</span>
                    <span>Traceable scientific outputs</span>
                  </div>
                )}
              </a>
              <div className="home-cat-body">
                <span className="home-cat-kicker">{cat.discipline}</span>
                <h3>{cat.label}</h3>
                <p>{cat.shortSummary}</p>
                <div className="home-cat-tags">
                  {cat.highlights.map(tag => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="home-cat-actions">
                  <a className="home-cat-primary" href={cat.primaryCta.href}>
                    {cat.primaryCta.label} <ArrowIcon />
                  </a>
                  <a className="home-cat-ghost" href={`/products/?category=${cat.id}`}>
                    Category
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

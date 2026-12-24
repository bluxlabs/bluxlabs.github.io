import React, { useEffect, useRef, useState } from 'react';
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

function MobileFacets({ progress, reduced }) {
  const targets = [
    [[260, 154], [390, 90], [390, 322]],
    [[260, 154], [390, 322], [300, 408]],
    [[260, 154], [300, 408], [180, 450]],
    [[180, 450], [300, 408], [390, 480]],
    [[0, 480], [180, 450], [390, 480]],
  ];
  return (
    <svg className="mobile-facets" viewBox="0 0 390 480" preserveAspectRatio="none" aria-hidden="true">
      {targets.map((points, i) => {
        const source = brandFacets[i];
        const raw = reduced ? 1 : clamp((progress - i * 0.045) / 0.85);
        const t = raw * raw * (3 - 2 * raw);
        const origin = source.basis.map(([x, y]) => [253 + x * 0.045, 140 + y * 0.045]);
        const target = points.map((pt, j) => pt.map((v, k) => origin[j][k] + (v - origin[j][k]) * t));
        return (
          <path
            key={i}
            d={source.d}
            transform={affine(source.basis, target)}
            opacity={reduced ? 1 : clamp(progress * 12)}
            fill={['#245dc3', '#173c73', '#1b427e', '#15325b', '#102849'][i]}
            stroke="#416eab"
            strokeWidth=".7"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

const facetClipPath = points =>
  `polygon(${points.map(([x, y]) => `${((x / 1122) * 100).toFixed(4)}% ${((y / 1402) * 100).toFixed(4)}%`).join(', ')})`;

// Build a deterministic self-similar hexagonal + equilateral triangular tessellation
// anchored at the Blux prism origin V0 (784, 269) for translucent depth behind the glass facets.
function buildSelfSimilarHexTriLattice() {
  const originX = 784;
  const originY = 269;
  const R = 164;
  const dx = Math.sqrt(3) * R;
  const dy = 1.5 * R;

  const macroEdges = [];
  const subEdges = [];
  const microEdges = [];
  const glassShards = [];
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
          subEdges.push(triPath(m1, m2, m3));

          if ((k + Math.abs(q) + Math.abs(r)) % 3 === 0) {
            glassShards.push({
              points: `${fmt(m1[0])},${fmt(m1[1])} ${fmt(m2[0])},${fmt(m2[1])} ${fmt(m3[0])},${fmt(m3[1])}`,
              opacity: distV0 < 320 ? 0.05 : 0.032,
            });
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
    glassShards,
  };
}

const HEX_TRI_LATTICE = buildSelfSimilarHexTriLattice();

// Geodesic light pulses along the exact shared simplicial seams + synchronized pass-through vertex bloom
const INTERIOR_VERTEX_KEYS = new Set([
  '784,269',
  '453.31,638',
  '691,737',
  '102,1030',
  '588,1097',
  '1018,1354',
]);

const PULSE_SPECS = [
  {
    id: 'a',
    className: 'topo-pulse topo-pulse-a',
    duration: 7.5,
    delay: 0,
    baseOpacity: 0.28,
    progressOpacity: 0.54,
    points: [[0, 643], [784, 269], [691, 737], [1018, 1354]],
  },
  {
    id: 'b',
    className: 'topo-pulse topo-pulse-b',
    duration: 9.5,
    delay: -3.2,
    baseOpacity: 0.16,
    progressOpacity: 0.56,
    points: [[784, 269], [453.31, 638], [102, 1030], [588, 1097], [1018, 1354]],
  },
  {
    id: 'c',
    className: 'topo-pulse topo-pulse-c',
    duration: 11.0,
    delay: -6.4,
    baseOpacity: 0.14,
    progressOpacity: 0.46,
    points: [[784, 269], [1122, 960], [1018, 1354], [0, 1402]],
  },
];

// Exact synchronization: pulse dash (len=14) travels offset 14 -> -114 (span=128).
// Dash center crosses path coordinate s (0..100) at normalized time u = (s + 7) / 128.
// Bloom keyframes peak at u_peak = 0.055 and return to 0 at 0.115.
const PULSE_DATA = PULSE_SPECS.map(spec => {
  const cum = [0];
  for (let i = 1; i < spec.points.length; i++) {
    const [x0, y0] = spec.points[i - 1];
    const [x1, y1] = spec.points[i];
    cum.push(cum[i - 1] + Math.hypot(x1 - x0, y1 - y0));
  }
  const total = cum[cum.length - 1] || 1;
  const d = spec.points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x},${y}`).join(' ');
  const flares = [];
  spec.points.forEach(([x, y], idx) => {
    const key = `${x},${y}`;
    if (!INTERIOR_VERTEX_KEYS.has(key)) return;
    const s = (cum[idx] / total) * 100;
    const uHit = (s + 7) / 128;
    let flareDelay = spec.delay + (uHit - 0.055) * spec.duration;
    while (flareDelay > 0) flareDelay -= spec.duration;
    while (flareDelay <= -spec.duration) flareDelay += spec.duration;
    flares.push({
      id: `${spec.id}-${idx}`,
      x,
      y,
      primary: key === '784,269' || key === '691,737' || key === '1018,1354',
      duration: spec.duration,
      delay: Number(flareDelay.toFixed(3)),
    });
  });
  return { ...spec, d, flares };
});

function SelfSimilarHexTriLattice() {
  return (
    <svg className="spatial-art hex-tri-lattice" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="hex-lattice-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4ecbf7" stopOpacity="0.18" />
          <stop offset="55%" stopColor="#1b6cb8" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#081321" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="784" cy="269" r="340" fill="url(#hex-lattice-glow)" />
      <circle cx="1018" cy="1354" r="280" fill="url(#hex-lattice-glow)" opacity="0.65" />
      <g>
        {HEX_TRI_LATTICE.glassShards.map((shard, i) => (
          <polygon key={i} points={shard.points} fill="#4dc8f5" fillOpacity={shard.opacity} />
        ))}
      </g>
      <path
        d={HEX_TRI_LATTICE.macroPath}
        fill="none"
        stroke="#4db8e6"
        strokeWidth="0.6"
        strokeOpacity="0.12"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={HEX_TRI_LATTICE.subPath}
        fill="none"
        stroke="#6ad6fa"
        strokeWidth="0.55"
        strokeOpacity="0.14"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={HEX_TRI_LATTICE.microPath}
        fill="none"
        stroke="#92e4ff"
        strokeWidth="0.55"
        strokeOpacity="0.18"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function TopologicalField({ progress, reduced }) {
  const p = reduced ? 1 : progress;
  const flareGroupOpacity = reduced ? 0 : clamp((p - 0.15) / 0.45);
  return (
    <svg className="spatial-art topo-field" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="topo-spine-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#39bdeb" stopOpacity="0" />
          <stop offset="45%" stopColor="#8ce6ff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#39bdeb" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="topo-vertex-bloom-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e8fbff" stopOpacity="0.95" />
          <stop offset="24%" stopColor="#74dfff" stopOpacity="0.62" />
          <stop offset="58%" stopColor="#2caee8" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2caee8" stopOpacity="0" />
        </radialGradient>
        <mask id="topo-exclude-paper" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="1122" height="1402">
          <rect width="1122" height="1402" fill="white" />
          <polygon points="0,64 784,269 0,643" fill="black" />
        </mask>
      </defs>

      <g mask="url(#topo-exclude-paper)">
        {/* Animated geodesic light pulses along the primary simplicial seams */}
        <g fill="none" stroke="url(#topo-spine-grad)" strokeWidth="1.35" strokeLinecap="round" vectorEffect="non-scaling-stroke">
          {PULSE_DATA.map(pulse => (
            <path
              key={pulse.id}
              className={pulse.className}
              d={pulse.d}
              pathLength="100"
              opacity={reduced ? 0 : pulse.baseOpacity + p * pulse.progressOpacity}
            />
          ))}
        </g>

        {/* Soft optical vertex bloom (泛光) — invisible at rest, flares only when a light pulse passes through */}
        <g className="topo-vertex-flares" opacity={flareGroupOpacity}>
          {PULSE_DATA.flatMap(pulse =>
            pulse.flares.map(flare => (
              <circle
                key={flare.id}
                className="topo-vertex-flare"
                cx={flare.x}
                cy={flare.y}
                r={flare.primary ? 34 : 26}
                fill="url(#topo-vertex-bloom-grad)"
                style={{
                  animationDuration: `${flare.duration}s`,
                  animationDelay: `${flare.delay}s`,
                }}
              />
            ))
          )}
        </g>
      </g>
    </svg>
  );
}

function SpatialOpening() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    let frame = 0;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(media.matches);
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!ref.current) return;
        const width = ref.current.clientWidth || 1122;
        setProgress(clamp(-ref.current.getBoundingClientRect().top / (width * 0.62)));
      });
    };
    update();
    media.addEventListener('change', change);
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener('change', change);
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, []);

  return (
    <section className="spatial-opening" style={{ '--unfold': reduced ? 1 : progress }} ref={ref} aria-label="Blux introduction">
      <SelfSimilarHexTriLattice />
      <svg className="spatial-art" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
        <polygon className="desktop-paper" fill="#f5f6f8" points="0,64 784,269 0,643" />
        <polygon className="mobile-paper" fill="#f5f6f8" points="0,64 1122,269 0,880" />
        <polygon fill="#245dc3" points="784,269 1122,17 1122,577" />
        <g stroke="#294b79" strokeWidth=".65" strokeLinejoin="round">
          <polygon fill="#0d2647" fillOpacity="0.82" points="784,269 453.31,638 691,737" />
          <polygon fill="#153968" fillOpacity="0.82" points="784,269 691,737 747,491" />
          <polygon fill="#15325b" fillOpacity="0.82" points="102,1030 588,1097 573,1150" />
          <polygon fill="#102849" fillOpacity="0.82" points="588,1097 1018,1354 573,1150" />
          <path fill="none" d="M784 269L1122 960L1018 1354L1122 1402M453.31 638L102 1030L0 1013" />
        </g>
      </svg>
      <svg className="spatial-art moving-facets" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
        {navigationFacets.map((item, i) => {
          const raw = reduced ? 1 : clamp((progress - i * 0.025) / 0.52);
          const t = raw * raw * (3 - 2 * raw);
          const source = brandFacets[i];
          const logoScale = 82 / 1000;
          const logoOffsetY = 222 + (95 - 82 * 1.1547) / 2;
          const origin = source.basis.map(([x, y]) => [743 + x * logoScale, logoOffsetY + y * logoScale]);
          const target = item.points.map((pt, j) => pt.map((v, k) => origin[j][k] + (v - origin[j][k]) * t));
          return (
            <g key={item.id} data-facet={item.id} data-facet-points={JSON.stringify(target)}>
              <path
                opacity={reduced ? 1 : clamp(progress * 9)}
                d={source.d}
                transform={affine(source.basis, target)}
                fill={item.color}
                fillOpacity="0.8"
                stroke="#294b79"
                strokeWidth=".7"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}
        <image href="/assets/logo.svg" x="743" y="222" width="82" height="95" opacity={reduced ? 0 : clamp(1 - progress * 7)} />
      </svg>
      {navigationFacets.map((item, i) => (
        <DesktopFacetLight key={item.id} item={item} source={brandFacets[i]} transform={affine(brandFacets[i].basis, item.points)} />
      ))}
      <TopologicalField progress={progress} reduced={reduced} />
      <nav className="facet-navigation" aria-label="Explore Blux">
        {navigationFacets.map((item, i) => {
          const raw = reduced ? 1 : clamp((progress - i * 0.025) / 0.52);
          const opacity = reduced ? 1 : clamp((raw - 0.94) * 18);
          return (
            <FacetLink
              key={item.id}
              item={item}
              index={i}
              visible={opacity > 0.9}
              opacity={opacity}
              clipPath={facetClipPath(item.points)}
              labelStyle={{
                left: `calc(${(item.box[0] / 1122) * 100}% + var(--facet-shift-x, 0%))`,
                top: `calc(${(item.box[1] / 1402) * 100}% + var(--facet-shift-y, 0%))`,
                width: `${(item.box[2] / 1122) * 100}%`,
              }}
            />
          );
        })}
      </nav>
      <MobileFacets progress={progress} reduced={reduced} />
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
        setScroll({
          y: -ref.current.getBoundingClientRect().top,
          height: innerHeight,
          width: ref.current.clientWidth,
          reduced: media.matches,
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
                vectorEffect="non-scaling-stroke"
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
  return (
    <>
      <MobileSpatialOpening />
      <SpatialOpening />
      <nav className="mobile-directory" aria-label="Explore Blux">
        {navigationFacets.map((facet, i) => (
          <a className="reveal" href={`/${facet.id}/`} key={facet.id}>
            <span>0{i + 1}</span>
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
                  <img src={cat.heroImage} alt={cat.heroAlt} loading="eager" decoding="async" />
                ) : (
                  <div className="home-cat-workflow" aria-hidden="true">
                    <span>01 · Experimental files &amp; metadata</span>
                    <span>02 · Automated processing pipelines</span>
                    <span>03 · Traceable scientific outputs</span>
                  </div>
                )}
              </a>
              <div className="home-cat-body">
                <span className="home-cat-kicker">
                  {cat.index} / {cat.label}
                </span>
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

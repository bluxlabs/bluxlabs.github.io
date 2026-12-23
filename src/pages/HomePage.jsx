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

const TOPO_VERTICES = [
  { id: 'V0', x: 784, y: 269, primary: true },
  { id: 'V1', x: 453.31, y: 638 },
  { id: 'V2', x: 691, y: 737, primary: true },
  { id: 'V3', x: 102, y: 1030 },
  { id: 'V4', x: 588, y: 1097 },
  { id: 'V5', x: 1018, y: 1354, primary: true },
];

// Barycenters of the 5 unfolded 2-simplices forming the Poincaré dual graph
const DUAL_CENTROIDS = navigationFacets.map(f => [
  (f.points[0][0] + f.points[1][0] + f.points[2][0]) / 3,
  (f.points[0][1] + f.points[1][1] + f.points[2][1]) / 3,
]);
const DUAL_EDGES = [
  [0, 1], // Products <-> Team
  [1, 3], // Team <-> About
  [3, 2], // About <-> Events
  [1, 4], // Team <-> Contact
  [3, 4], // About <-> Contact
];

function TopologicalField({ progress, reduced }) {
  const p = reduced ? 1 : progress;
  const dualOpacity = reduced ? 0.22 : clamp((p - 0.55) / 0.38) * 0.22;
  const nodeOpacity = reduced ? 0.92 : clamp((p - 0.35) / 0.45) * 0.92;
  return (
    <svg className="spatial-art topo-field" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="topo-spine-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#39bdeb" stopOpacity="0" />
          <stop offset="45%" stopColor="#8ce6ff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#39bdeb" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="topo-hub-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4ecbf7" stopOpacity="0.22" />
          <stop offset="60%" stopColor="#1b6cb8" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#081321" stopOpacity="0" />
        </radialGradient>
        <mask id="topo-exclude-paper" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="1122" height="1402">
          <rect width="1122" height="1402" fill="white" />
          <polygon points="0,64 784,269 0,643" fill="black" />
        </mask>
      </defs>

      <g mask="url(#topo-exclude-paper)">
      {/* Soft manifold field luminescence around the logo singularity V0 and sink V5 */}
      <circle cx="784" cy="269" r="320" fill="url(#topo-hub-glow)" opacity={0.55 + p * 0.35} />
      <circle cx="1018" cy="1354" r="280" fill="url(#topo-hub-glow)" opacity={0.25 + p * 0.55} />

      {/* Continuous Morse-theory topological level curves (saddle + source contours) */}
      <g className="topo-contours" fill="none" stroke="#39bdeb" strokeWidth="0.65" vectorEffect="non-scaling-stroke">
        <path d="M 0,760 C 260,640 520,560 784,269 C 890,560 980,820 1122,1010" opacity="0.16" />
        <path d="M 0,860 C 290,740 530,680 735,455 C 835,690 930,975 1122,1150" opacity="0.13" />
        <path d="M 0,955 C 310,860 520,820 691,737 C 815,910 910,1135 1065,1380" opacity="0.14" />
        <path d="M 140,1402 C 340,1190 540,1085 691,920 C 830,770 960,655 1122,520" opacity="0.1" />
        <path d="M 380,1402 C 555,1215 715,1120 845,980 C 950,865 1035,785 1122,700" opacity="0.11" />
        {/* Concentric geodesic arcs radiating from the V0 prism origin */}
        <circle cx="784" cy="269" r="145" opacity="0.15" strokeDasharray="3 6" />
        <circle cx="784" cy="269" r="275" opacity="0.1" strokeDasharray="2 8" />
        <circle cx="1018" cy="1354" r="165" opacity={0.14 * p} strokeDasharray="3 6" />
      </g>

      {/* Poincaré dual graph connecting the barycenters of adjacent 2-simplices */}
      <g
        className="topo-dual"
        fill="none"
        stroke="#73d9fa"
        strokeWidth="0.8"
        strokeDasharray="4 6"
        vectorEffect="non-scaling-stroke"
        opacity={dualOpacity}
      >
        {DUAL_EDGES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={DUAL_CENTROIDS[a][0]}
            y1={DUAL_CENTROIDS[a][1]}
            x2={DUAL_CENTROIDS[b][0]}
            y2={DUAL_CENTROIDS[b][1]}
          />
        ))}
        {DUAL_CENTROIDS.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.2" fill="#73d9fa" stroke="none" />
        ))}
      </g>

      {/* Animated geodesic light pulses along the primary simplicial spine */}
      <g fill="none" stroke="url(#topo-spine-grad)" strokeWidth="1.35" strokeLinecap="round" vectorEffect="non-scaling-stroke">
        <path
          className="topo-pulse topo-pulse-a"
          d="M 0,643 L 784,269 L 691,737 L 1018,1354"
          pathLength="100"
          opacity={0.28 + p * 0.52}
        />
        <path
          className="topo-pulse topo-pulse-b"
          d="M 784,269 L 453.31,638 L 102,1030 L 588,1097 L 1018,1354"
          pathLength="100"
          opacity={0.15 + p * 0.55}
        />
        <path
          className="topo-pulse topo-pulse-c"
          d="M 784,269 L 1122,960 L 1018,1354 L 0,1402"
          pathLength="100"
          opacity={0.12 + p * 0.45}
        />
      </g>

      {/* 0-simplex vertex nodes locked to exact shared simplicial intersections */}
      <g className="topo-vertices" opacity={nodeOpacity}>
        {TOPO_VERTICES.map(v => (
          <g key={v.id} transform={`translate(${v.x}, ${v.y})`}>
            <circle
              className={v.primary ? 'topo-node-ring is-primary' : 'topo-node-ring'}
              r={v.primary ? 9 : 6}
              fill="none"
              stroke="#62d2f7"
              strokeWidth="0.8"
              vectorEffect="non-scaling-stroke"
              opacity={v.primary ? 0.55 : 0.35}
            />
            <circle r={v.primary ? 2.8 : 2} fill="#9fe8ff" />
          </g>
        ))}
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
      <svg className="spatial-art" viewBox="0 0 1122 1402" preserveAspectRatio="none" aria-hidden="true">
        <polygon className="desktop-paper" fill="#f5f6f8" points="0,64 784,269 0,643" />
        <polygon className="mobile-paper" fill="#f5f6f8" points="0,64 1122,269 0,880" />
        <polygon fill="#245dc3" points="784,269 1122,17 1122,577" />
        <g stroke="#294b79" strokeWidth=".65" strokeLinejoin="round">
          <polygon fill="#0d2647" points="784,269 453.31,638 691,737" />
          <polygon fill="#153968" points="784,269 691,737 747,491" />
          <polygon fill="#15325b" points="102,1030 588,1097 573,1150" />
          <polygon fill="#102849" points="588,1097 1018,1354 573,1150" />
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
      <div className="topo-hud" aria-hidden="true">
        <span>M² // SIMPLICIAL MANIFOLD</span>
        <span>χ = 1</span>
        <span>φ = {(reduced ? 1 : progress).toFixed(2)}</span>
      </div>
      <nav className="facet-navigation" aria-label="Explore Blux">
        {navigationFacets.map((item, i) => {
          const raw = reduced ? 1 : clamp((progress - i * 0.025) / 0.52);
          const opacity = reduced ? 1 : clamp((raw - 0.94) * 18);
          return (
            <div
              className="facet-navigation-position"
              key={item.id}
              style={{
                left: `calc(${(item.box[0] / 1122) * 100}% + var(--facet-shift-x, 0%))`,
                top: `calc(${(item.box[1] / 1402) * 100}% + var(--facet-shift-y, 0%))`,
                width: `${(item.box[2] / 1122) * 100}%`,
                opacity,
                visibility: opacity > 0.02 ? 'visible' : 'hidden',
                pointerEvents: opacity > 0.9 ? 'auto' : 'none',
              }}
            >
              <FacetLink item={item} index={i} visible={opacity > 0.9} />
            </div>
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
            <Action href="/configure/">
              Configure &amp; Quote <span><ArrowIcon /></span>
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

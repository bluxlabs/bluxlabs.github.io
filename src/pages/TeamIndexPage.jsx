import React, { useEffect, useRef, useState } from 'react';
import { Action } from '@/components/Action.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { ChapterFacet } from '@/components/ChapterFacet.jsx';
import content from '@/data/content.json';
import { personUrl, slug } from '@/lib/slug.js';

function TeamCard({ person, index }) {
  const [sunlit, setSunlit] = useState(false);
  const taps = useRef({ count: 0, last: 0 });
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function tap() {
    const now = performance.now();
    taps.current.count = now - taps.current.last > 1500 ? 1 : taps.current.count + 1;
    taps.current.last = now;
    if (taps.current.count === 10) {
      taps.current.count = 0;
      clearTimeout(timer.current);
      setSunlit(true);
      timer.current = setTimeout(() => setSunlit(false), 6000);
    }
  }

  const portrait = person.portrait ? (
    <div className={`team-portrait-frame${sunlit ? ' sunlit' : ''}`}>
      <img
        className="portrait"
        loading="lazy"
        decoding="async"
        src={person.portraitThumb || person.portrait}
        alt={person.name}
        style={{
          viewTransitionName: `portrait-${slug(person.name)}`,
          objectFit: person.portraitFit,
          backgroundColor: person.portraitFit === 'contain' ? '#fff' : undefined,
        }}
      />
    </div>
  ) : (
    <div className="portrait-absent" aria-hidden="true">
      <span>{person.name.split(' ').map(n => n[0]).join('')}</span>
    </div>
  );

  return (
    <article className="person reveal">
      {person.bio ? (
        <a
          className="portrait-link observation-window"
          data-pointer-feedback="portrait"
          href={personUrl(person)}
          aria-label={`Read ${person.name}'s profile`}
        >
          {portrait}
          <span className="portrait-open" aria-hidden="true">
            <ArrowIcon />
          </span>
        </a>
      ) : (
        portrait
      )}
      <div className="person-caption">
        <p className="eyebrow">
          <span className="person-index">{String(index + 1).padStart(2, '0')}</span>
          {person.role}
        </p>
        <h2 className="card-title">
          {person.name === 'Sol Wang' ? (
            <button type="button" className="sol-name" onClick={tap}>
              {person.name}
            </button>
          ) : (
            person.name
          )}
        </h2>
        {person.bio ? (
          <Action href={personUrl(person)}>
            Read profile <span><ArrowIcon /></span>
          </Action>
        ) : (
          <span className="quiet">Blux leadership</span>
        )}
      </div>
    </article>
  );
}

export function TeamIndexPage() {
  return (
    <section id="team" className="section team">
      <div className="section-label">Company / Team</div>
      <div className="section-heading reveal">
        <ChapterFacet />
        <h1>
          Different disciplines.
          <br />
          <span>Shared questions.</span>
        </h1>
        <p>
          The people building Blux.
          <br />
          From instruments to infrastructure.
        </p>
      </div>
      <div className="team-grid">
        {content.people.map((person, i) => (
          <TeamCard key={person.name} person={person} index={i} />
        ))}
      </div>
    </section>
  );
}

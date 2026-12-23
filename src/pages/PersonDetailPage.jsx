import React from 'react';
import { Breadcrumb } from '@/layout/Breadcrumb.jsx';
import { Action } from '@/components/Action.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import content from '@/data/content.json';
import { slug } from '@/lib/slug.js';

export function PersonDetailPage({ route }) {
  const person = route.params.person;
  const statement = content.statements.find(s => s.author === person.name);
  const index = String(content.people.indexOf(person) + 1).padStart(2, '0');

  return (
    <article className="detail-page person-detail">
      <Breadcrumb category="Team" title={person.name} />
      <div className="profile-layout">
        <div className="profile-visual">
          {person.portrait && (
            <img
              className="profile-image"
              src={person.portrait}
              alt={person.name}
              style={{
                viewTransitionName: `portrait-${slug(person.name)}`,
                objectFit: person.portraitFit,
                backgroundColor: person.portraitFit === 'contain' ? '#fff' : undefined,
              }}
            />
          )}
          <div className="profile-index">
            <span>BLUX / TEAM</span>
            <span>{index}</span>
          </div>
        </div>
        <div className="profile-content">
          <p className="eyebrow">{person.role}</p>
          <h1>{person.name}</h1>
          <div className="profile-rule" aria-hidden="true" />
          <div className="reading-copy">
            {person.bio.split('\n\n').map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>

          {statement && (
            <details className="profile-statement-collapse">
              <summary>
                <div>
                  <span className="eyebrow">Personal statement</span>
                  <h2>{statement.title}</h2>
                </div>
                <span className="statement-toggle-label" aria-hidden="true">
                  Expand ⌄
                </span>
              </summary>
              <div className="profile-statement-body reading-copy">
                <p className="profile-statement-intro">{statement.intro}</p>
                {statement.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </details>
          )}

          <Action href="/team/">
            All team members <span><ArrowIcon /></span>
          </Action>
        </div>
      </div>
    </article>
  );
}

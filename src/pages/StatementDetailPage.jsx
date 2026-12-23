import React from 'react';
import { Breadcrumb } from '@/layout/Breadcrumb.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { ChapterFacet } from '@/components/ChapterFacet.jsx';
import { ReadingProgress } from '@/components/ReadingProgress.jsx';
import content from '@/data/content.json';
import { personUrl } from '@/lib/slug.js';

export function StatementDetailPage({ route }) {
  const statement = route.params.statement;
  const person = content.people.find(p => p.name === statement.author);
  const index = String(content.statements.indexOf(statement) + 1).padStart(2, '0');

  return (
    <article className="detail-page article-page">
      <Breadcrumb category="Statements" title={statement.title} />
      <div className="article-heading" id="article-opening">
        <ChapterFacet />
        <div className="article-heading-meta">
          <p className="eyebrow">Personal statement</p>
          <span>{index}</span>
        </div>
        <h1>{statement.title}</h1>
        <a className="article-author" href={person ? personUrl(person) : '/team/'}>
          {person?.portrait && <img src={person.portrait} alt="" />}
          <span>
            {statement.author}
            <small>{person?.role}</small>
          </span>
          <ArrowIcon />
        </a>
      </div>
      <div className="article-layout">
        <ReadingProgress index={index} />
        <div>
          <div className="reading-copy" id="article-reading">
            <p className="article-intro">{statement.intro}</p>
            <div id="article-perspective">
              {statement.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="related" id="article-more">
            <a className="pointer-row" data-pointer-feedback="row" href="/statements/">
              All statements <span><ArrowIcon /></span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

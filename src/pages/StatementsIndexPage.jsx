import React from 'react';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';
import { ChapterFacet } from '@/components/ChapterFacet.jsx';
import content from '@/data/content.json';
import { statementUrl } from '@/lib/slug.js';

export function StatementsIndexPage() {
  return (
    <section id="statements" className="section statements">
      <div className="section-label">Perspectives</div>
      <div className="section-heading reveal">
        <ChapterFacet />
        <h1>
          Ideas beyond
          <br />
          <span>the instrument.</span>
        </h1>
        <p>
          Personal perspectives from our team.
          <br />
          The questions behind the work.
        </p>
      </div>
      <div className="statement-list">
        {content.statements.map((statement, i) => (
          <a
            className="statement reveal pointer-row"
            data-pointer-feedback="row"
            key={statement.author}
            href={statementUrl(statement)}
          >
            <span className="statement-number">0{i + 1}</span>
            <span>
              <small>{statement.author}</small>
              <h2 className="card-title">{statement.title}</h2>
            </span>
            <span aria-hidden="true">
              <ArrowIcon />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

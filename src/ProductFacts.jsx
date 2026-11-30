import React from 'react';
import {siteUrl} from './site-url.js';
import './product-facts.css';

function Figure({figure}) {
  return <figure className={'facts-figure facts-figure-' + (figure.tone || 'dark') + (figure.wide ? ' facts-figure-wide' : '')}>
    <a className="observation-window" data-pointer-feedback="image" href={figure.src} target="_blank" rel="noreferrer" aria-label={'Open image: ' + figure.alt}>
      <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" decoding="async"/>
    </a>
    <figcaption>{figure.caption}</figcaption>
  </figure>;
}

export function FactSection({section: s}) {
  const titleId = 'facts-' + s.id + '-title';
  const hasData = s.rows || s.table;
  return <section className="facts-section" id={s.id} aria-labelledby={titleId}>
    <div className="facts-heading">
      <div><p className="eyebrow">{s.eyebrow}</p><h2 id={titleId}>{s.title}</h2></div>
      {s.intro && <p>{s.intro}</p>}
    </div>
    {(hasData || s.figures) && <div className={'facts-body' + (hasData && s.figures ? ' facts-body-split' : '')}>
      {hasData && <div className="facts-data">
        {s.table && <table className="facts-table">
          <caption>{s.table.caption}</caption>
          <thead><tr>{s.table.head.map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
          <tbody>{s.table.rows.map(row => <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map(cell => <td key={cell}>{cell}</td>)}</tr>)}</tbody>
        </table>}
        {s.rows && <dl className="facts-list">{s.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      </div>}
      {s.figures && <div className="facts-figures">{s.figures.map(f => <Figure figure={f} key={f.src}/>)}</div>}
    </div>}
    {s.groups && <div className="facts-groups">{s.groups.map(([name, items], i) => <div key={name}>
      <h3><span>0{i + 1}</span>{name}</h3>
      <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
    </div>)}</div>}
    {s.cards && <div className="facts-cards">{s.cards.map(card => <article key={card.name}>
      <Figure figure={{...card.image, tone: 'light'}}/>
      <p className="eyebrow">{card.label}</p><h3>{card.name}</h3><p>{card.text}</p>
      {card.note && <p className="facts-card-note">{card.note}</p>}
    </article>)}</div>}
    {s.steps && <ol className="facts-steps">{s.steps.map(([name, text], i) => <li key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{text}</p></li>)}</ol>}
    {s.notes && <div className="facts-notes">{s.notes.map(note => <p key={note}>{note}</p>)}</div>}
  </section>;
}

export function ProductFacts({sections}) {
  return <>{sections.map(section => <FactSection section={section} key={section.id}/>)}</>;
}

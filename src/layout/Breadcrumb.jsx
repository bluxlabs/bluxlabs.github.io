import React from 'react';

export function Breadcrumb({ category, title }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span>/</span>
      {title ? (
        <>
          <a href={`/${category.toLowerCase()}/`}>{category}</a>
          <span>/</span>
          <span aria-current="page">{title}</span>
        </>
      ) : (
        <span aria-current="page">{category}</span>
      )}
    </nav>
  );
}

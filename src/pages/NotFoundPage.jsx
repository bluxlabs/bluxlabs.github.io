import React from 'react';
import { Action } from '@/components/Action.jsx';
import { ArrowIcon } from '@/components/ArrowIcon.jsx';

export function NotFoundPage() {
  return (
    <section className="section not-found">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <Action href="/">
        Return to Blux <ArrowIcon />
      </Action>
    </section>
  );
}

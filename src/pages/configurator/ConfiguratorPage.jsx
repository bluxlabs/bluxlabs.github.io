import React, { Suspense, lazy } from 'react';
import { ConfiguratorComingSoon } from '@/pages/configurator/ConfiguratorComingSoon.jsx';

const ConfiguratorWorkspace = lazy(() =>
  import('@/pages/configurator/ConfiguratorWorkspace.jsx').then(m => ({ default: m.ConfiguratorWorkspace }))
);

function isPreviewMode() {
  try {
    return new URLSearchParams(window.location.search).get('preview') === '1';
  } catch {
    return false;
  }
}

export function ConfiguratorPage() {
  if (!isPreviewMode()) {
    return <ConfiguratorComingSoon />;
  }

  return (
    <Suspense
      fallback={
        <section className="section cfg-page" aria-busy="true">
          <div className="section-label">Loading preview configurator…</div>
        </section>
      }
    >
      <ConfiguratorWorkspace />
    </Suspense>
  );
}

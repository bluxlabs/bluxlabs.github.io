import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { App } from '@/app/App.jsx';
import { appPath, siteUrl } from '@/app/site-url.js';
import { LEGACY_HASH_SECTIONS, resolveRoute } from '@/app/route-manifest.js';
import { loadRoutePage } from '@/app/routes.js';

// Base app-shell stylesheets (page-specific CSS is code-split with each lazy route module).
import '@/styles/base/styles.css';
import '@/styles/base/design-language.css';
import '@/styles/base/pointer-feedback.css';
import '@/styles/base/editorial-feedback.css';
import '@/styles/base/inner-pages.css';

async function bootstrap() {
  const legacySection = window.location.hash.slice(1);
  if (appPath() === '/' && LEGACY_HASH_SECTIONS.includes(legacySection)) {
    window.location.replace(siteUrl(`/${legacySection}/`));
    return;
  }

  const route = resolveRoute(appPath());
  // Load only the matched route's JS + CSS chunk before first render so each page
  // stays lean while avoiding any top-level await circular module deadlock.
  const Page = await loadRoutePage(route);

  flushSync(() =>
    createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <App route={route} Page={Page} />
      </React.StrictMode>
    )
  );
}

bootstrap();

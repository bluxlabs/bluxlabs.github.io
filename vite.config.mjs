import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { contactApi } from './server/vite-api.js';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(rootDir, 'src');

// Vite regenerates the entry tag; retain render blocking for incoming page snapshots.
function renderBlockingEntry() {
  return {
    name: 'blux-render-blocking-entry',
    transformIndexHtml: {
      order: 'post',
      handler: html =>
        html.replace(/<script\b[^>]*type="module"[^>]*>/g, tag =>
          tag.includes('blocking=') ? tag : tag.replace('<script', '<script blocking="render"')
        ),
    },
  };
}

// Safely rewrites JSX href/src attributes to siteUrl(...) AND automatically injects the import
// so components never suffer silent ReferenceErrors when adding new routes or assets.
function baseLinks({ types: t }) {
  return {
    visitor: {
      Program: {
        enter(programPath, state) {
          state.siteUrlId = null;
        },
        exit(programPath, state) {
          if (!state.siteUrlId) return;
          const importDecl = t.importDeclaration(
            [t.importSpecifier(state.siteUrlId, t.identifier('siteUrl'))],
            t.stringLiteral('@/app/site-url.js')
          );
          programPath.unshiftContainer('body', importDecl);
        },
      },
      JSXAttribute(attrPath, state) {
        if (!['href', 'src'].includes(attrPath.node.name.name)) return;
        const value = attrPath.node.value;
        if (!value) return;
        if (t.isStringLiteral(value) && !value.value.startsWith('/')) return;
        if (t.isJSXExpressionContainer(value) && t.isJSXEmptyExpression(value.expression)) return;

        if (!state.siteUrlId) {
          const programPath = attrPath.findParent(p => p.isProgram());
          state.siteUrlId = programPath.scope.generateUidIdentifier('bluxSiteUrl');
        }
        const arg = t.isStringLiteral(value) ? value : value.expression;
        attrPath.node.value = t.jsxExpressionContainer(t.callExpression(state.siteUrlId, [arg]));
      },
    },
  };
}

export default defineConfig({
  base: process.env.BUILD_BASE || '/',
  resolve: {
    alias: {
      '@': srcDir,
    },
  },
  build: {
    outDir: 'dist/client',
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/scheduler/')) {
            return 'react-vendor';
          }
          return undefined;
        },
      },
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom/client'],
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: ['terminal.local'],
    warmup: {
      clientFiles: ['./src/main.jsx'],
    },
  },
  plugins: [
    react({ babel: { plugins: [baseLinks] } }),
    renderBlockingEntry(),
    contactApi({ ...loadEnv('development', process.cwd(), ''), ...process.env }),
  ],
});

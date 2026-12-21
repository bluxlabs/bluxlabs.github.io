/* Global hidden switch for debug-only UI controls across bluxlabs.com.
 * Mark debug controls with [data-debug-control] (and `hidden` in HTML).
 * Toggle via ?debug=1 / ?debug=0, Alt+Shift+D, or window.bluxDebug(true|false).
 */
(() => {
  const STORAGE_KEY = 'blux:debug';
  const root = document.documentElement;

  const readStored = () => {
    try { return window.localStorage?.getItem(STORAGE_KEY) === '1'; } catch { return false; }
  };
  const writeStored = (enabled) => {
    try {
      if (enabled) window.localStorage?.setItem(STORAGE_KEY, '1');
      else window.localStorage?.removeItem(STORAGE_KEY);
    } catch {}
  };

  let enabled = readStored();
  try {
    const param = new URLSearchParams(window.location.search).get('debug');
    if (param === '1' || param === 'true') {
      enabled = true;
      writeStored(true);
    } else if (param === '0' || param === 'false') {
      enabled = false;
      writeStored(false);
    }
  } catch {}

  const sync = () => {
    root.dataset.debug = enabled ? 'on' : 'off';
    document.querySelectorAll('[data-debug-control]').forEach((el) => {
      if (!el.classList.contains('motion-controls')) el.hidden = !enabled;
    });
    window.dispatchEvent(new CustomEvent('blux:debug-change', { detail: { enabled } }));
  };

  const setDebug = (next) => {
    enabled = typeof next === 'boolean' ? next : !enabled;
    writeStored(enabled);
    sync();
    return enabled;
  };

  window.bluxDebug = setDebug;
  sync();
  document.addEventListener('DOMContentLoaded', sync, { once: true });
  window.addEventListener('keydown', (event) => {
    if (event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && event.code === 'KeyD') {
      event.preventDefault();
      setDebug();
    }
  });
})();

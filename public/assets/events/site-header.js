// Progressive enhancement for the unified Blux top header on standalone /events/ pages
(() => {
  const header = document.querySelector('.blux-site-header');
  if (!header) return;

  const nav = header.querySelector('#site-navigation');
  const toggle = header.querySelector('.menu-toggle');
  const groups = Array.from(header.querySelectorAll('details.nav-group'));

  const setMenu = open => {
    if (!nav || !toggle) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.textContent = open ? 'Close' : 'Menu';
  };

  toggle?.addEventListener('click', () => {
    setMenu(!nav.classList.contains('open'));
  });

  groups.forEach(group => {
    group.addEventListener('toggle', () => {
      if (!group.open) return;
      groups.forEach(other => {
        if (other !== group) other.open = false;
      });
    });
  });

  document.addEventListener('pointerdown', event => {
    if (header.contains(event.target)) return;
    groups.forEach(g => { g.open = false; });
    setMenu(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    groups.forEach(g => { g.open = false; });
    setMenu(false);
  });
})();

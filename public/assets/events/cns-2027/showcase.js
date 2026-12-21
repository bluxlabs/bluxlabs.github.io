(() => {
  const showcase = document.querySelector('[data-witness-showcase]');
  if (!showcase) return;
  const tabs = Array.from(showcase.querySelectorAll('[role="tab"]'));
  const panels = Array.from(showcase.querySelectorAll('[role="tabpanel"]'));

  const activate = (nextIndex, moveFocus = false) => {
    tabs.forEach((tab, index) => {
      const selected = index === nextIndex;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = panels[index];
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) tabs[nextIndex]?.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        activate(next, true);
      }
    });
  });
})();

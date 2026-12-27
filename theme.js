'use strict';
(() => {
  const root = document.documentElement;
  let theme = 'light';
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch { /* Browsing with storage disabled still supports toggling. */ }

  function applyTheme() {
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'light' ? '#ffffff' : '#0b0d12';
    const button = document.querySelector('.theme-toggle');
    if (button) {
      button.hidden = false;
      button.textContent = theme === 'light' ? 'Dark' : 'Light';
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }

  // Run in the head before styles load to prevent a flash of the wrong theme.
  applyTheme();
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    document.querySelector('.theme-toggle')?.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', theme); } catch { /* Optional persistence. */ }
      applyTheme();
    });
  });
})();

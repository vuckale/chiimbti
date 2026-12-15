(() => {
  const key = 'chiikawa-mbti-theme';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const favicon = document.querySelector('link[rel="icon"]');
  const lightIcon = favicon.href;
  const darkIcon = new URL(favicon.dataset.dark, document.baseURI).href;
  let theme = 'light';
  let toggle;

  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch {
    // The theme can still be changed for the current visit.
  }

  function applyTheme() {
    root.dataset.theme = theme;
    favicon.href = theme === 'dark' ? darkIcon : lightIcon;
    themeColor.content = theme === 'dark' ? '#171D24' : '#D1E3BB';
    toggle?.setAttribute('aria-pressed', String(theme === 'dark'));
  }

  applyTheme();

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('#theme-toggle');
    applyTheme();
    toggle.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The current theme is already applied.
      }
    });
  });
})();

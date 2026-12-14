import { useEffect, useState } from 'react';

export default function ThemeSelect() {
  const root = document.documentElement;
  const [theme, setTheme] = useState(() => root.dataset.theme || 'system');

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    const syncChrome = () => { meta.content = getComputedStyle(root).backgroundColor; };
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    syncChrome();
    system.addEventListener('change', syncChrome);
    return () => system.removeEventListener('change', syncChrome);
  }, [root, theme]);

  function choose(choice) {
    if (choice === 'system') delete root.dataset.theme;
    else root.dataset.theme = choice;
    setTheme(choice);
    try {
      if (choice === 'system') localStorage.removeItem('mb-portfolio-theme');
      else localStorage.setItem('mb-portfolio-theme', choice);
    } catch { /* The choice still applies for this visit. */ }
  }

  return (
    <div role="group" aria-label="Colour theme" className="theme-control">
      {Object.entries({
        System: 'M3 4h18v13H3z M12 17v4 M8 21h8',
        Light: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.4 1.4 M17.6 17.6 19 19 M5 19l1.4-1.4 M17.6 6.4 19 5',
        Dark: 'M20.8 14.5A9 9 0 0 1 9.5 3.2a9 9 0 1 0 11.3 11.3Z',
      }).map(([label, path]) => (
        <button key={label} aria-label={label} title={label} aria-pressed={theme === label.toLowerCase()}
          onClick={() => choose(label.toLowerCase())}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
        </button>
      ))}
    </div>
  );
}

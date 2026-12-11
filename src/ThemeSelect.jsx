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

  function choose(event) {
    const choice = event.target.value;
    if (choice === 'system') delete root.dataset.theme;
    else root.dataset.theme = choice;
    setTheme(choice);
    try {
      if (choice === 'system') localStorage.removeItem('mb-portfolio-theme');
      else localStorage.setItem('mb-portfolio-theme', choice);
    } catch { /* The choice still applies for this visit. */ }
  }

  return (
    <label className="theme-control">
      <span className="theme-swatch" aria-hidden="true" />
      <select aria-label="Colour theme" value={theme} onChange={choose}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}

import { useEffect, useState } from 'react';

export default function Theme() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);

  function toggle() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(theme === 'dark');
    try { localStorage.setItem('theme', theme); } catch { /* Storage can be disabled. */ }
  }

  return (
    <button type="button" className="theme" onClick={toggle} aria-pressed={dark} aria-label="Dark mode">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        {dark
          ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2" /></>
          : <path d="M21 13.1A9 9 0 1 1 10.9 3a7 7 0 0 0 10.1 10.1Z" />}
      </svg>
    </button>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

const THEME_KEY = 'gdgsl-theme';

// The sun/moon swap is pure CSS (globals.css), so the right icon shows before hydration.
export default function ThemeToggle({ className = 'icon-btn', size = 20 }: { className?: string; size?: number }) {
  const [label, setLabel] = useState('Switch light / dark mode');

  useEffect(() => {
    const root = document.documentElement;
    const update = () =>
      setLabel(root.getAttribute('data-theme') === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    update();
    // Keep every toggle's label in sync when another toggle changes the theme.
    const obs = new MutationObserver(update);
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }

  return (
    <button type="button" className={className} onClick={toggle} aria-label={label} title={label}>
      <span className="theme-icon-dark"><Icon name="sun" size={size} /></span>
      <span className="theme-icon-light"><Icon name="moon" size={size} /></span>
    </button>
  );
}

'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Icon from './Icon';

const THEME_KEY = 'gdgsl-theme';
let switchTimer = 0;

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

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    const apply = () => {
      // Added here (not before) so the page snapshot taken before the switch stays untouched.
      // `theme-instant` lands the new theme fully formed, so the reveal shows the finished look.
      root.classList.add('theme-switching', 'theme-instant');
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {}
    };
    // `theme-switching` lets one-off effects (the moon setting) run only on a real switch.
    window.clearTimeout(switchTimer);
    switchTimer = window.setTimeout(() => root.classList.remove('theme-switching', 'theme-fade', 'theme-instant'), 2200);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
    };
    if (!reduce && doc.startViewTransition) {
      // The new theme spreads out in a circle from the button until it covers the screen.
      const r = e.currentTarget.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const vt = doc.startViewTransition(apply);
      vt.ready
        .then(() => {
          root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 450, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
          );
        })
        .catch(() => {});
      vt.finished.finally(() => root.classList.remove('theme-instant')).catch(() => {});
    } else {
      // Fallback: ease colours instead of snapping.
      if (!reduce) root.classList.add('theme-fade');
      apply();
    }
  }

  return (
    <button type="button" className={className} onClick={toggle} aria-label={label} title={label}>
      <span className="theme-icon-dark"><Icon name="sun" size={size} /></span>
      <span className="theme-icon-light"><Icon name="moon" size={size} /></span>
    </button>
  );
}

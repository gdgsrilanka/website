'use client';

import { useEffect, useState, type MouseEvent } from 'react';
import Icon from './Icon';

const THEME_KEY = 'gdgsl-theme';
const THEME_MODES = ['system', 'light', 'dark'] as const;
type ThemeMode = (typeof THEME_MODES)[number];
type ResolvedTheme = Exclude<ThemeMode, 'system'>;
let switchTimer = 0;

function isThemeMode(value: string | undefined): value is ThemeMode {
  return THEME_MODES.includes(value as ThemeMode);
}

function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode !== 'system') return mode;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function nextThemeMode(mode: ThemeMode): ThemeMode {
  return THEME_MODES[(THEME_MODES.indexOf(mode) + 1) % THEME_MODES.length];
}

// The mode icons are swapped in CSS, so the saved choice is visible before hydration.
export default function ThemeToggle({ className = 'icon-btn', size = 20 }: { className?: string; size?: number }) {
  const [label, setLabel] = useState('Theme: system. Click to use light mode');

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => {
      const storedMode = root.dataset.themeMode;
      const mode = isThemeMode(storedMode) ? storedMode : 'system';
      const resolved = root.dataset.theme === 'dark' ? 'dark' : 'light';
      const next = nextThemeMode(mode);
      const current = mode === 'system' ? `system (${resolved})` : mode;
      setLabel(`Theme: ${current}. Click to use ${next} mode`);
    };
    const followSystem = () => {
      if (root.dataset.themeMode === 'system') {
        root.dataset.theme = media.matches ? 'dark' : 'light';
      }
    };

    update();
    media.addEventListener('change', followSystem);
    // Keep every toggle's label in sync when another toggle changes the mode.
    const obs = new MutationObserver(update);
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-theme-mode'] });
    return () => {
      media.removeEventListener('change', followSystem);
      obs.disconnect();
    };
  }, []);

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const storedMode = root.dataset.themeMode;
    const currentMode = isThemeMode(storedMode) ? storedMode : 'system';
    const nextMode = nextThemeMode(currentMode);
    const currentTheme = root.dataset.theme === 'dark' ? 'dark' : 'light';
    const nextTheme = resolveTheme(nextMode);
    const apply = () => {
      // Added here (not before) so the page snapshot taken before the switch stays untouched.
      // `theme-instant` lands the new theme fully formed, so the reveal shows the finished look.
      root.classList.add('theme-switching', 'theme-instant');
      root.dataset.themeMode = nextMode;
      root.dataset.theme = nextTheme;
      try {
        localStorage.setItem(THEME_KEY, nextMode);
      } catch {}
    };

    // A mode can change without changing the resolved colours (for example, system-light to light).
    if (currentTheme === nextTheme) {
      root.dataset.themeMode = nextMode;
      try {
        localStorage.setItem(THEME_KEY, nextMode);
      } catch {}
      return;
    }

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
      <span className="theme-icon theme-icon-system"><Icon name="system" size={size} /></span>
      <span className="theme-icon theme-icon-light"><Icon name="sun" size={size} /></span>
      <span className="theme-icon theme-icon-dark"><Icon name="moon" size={size} /></span>
    </button>
  );
}

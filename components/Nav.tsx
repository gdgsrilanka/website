'use client';

import { useEffect, useRef, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { GdgLockup } from './Logo';
import { navLinks, joinUrl } from '@/data/site';
import styles from './Nav.module.css';

export default function Nav({
  alwaysVisible = false,
  currentPath,
}: {
  alwaysVisible?: boolean;
  currentPath?: string;
}) {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [wide, setWide] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [nativePopover, setNativePopover] = useState(true);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const supportsPopover = 'showPopover' in HTMLElement.prototype;
    setNativePopover(supportsPopover);
    let frame = 0;

    const measure = () => {
      frame = 0;
      const wasOpen = supportsPopover && menu.matches(':popover-open');

      header.classList.add(styles.measuring);
      menu.removeAttribute('popover');
      const fits = inner.scrollWidth <= inner.clientWidth;
      header.classList.remove(styles.measuring);

      if (!fits) {
        menu.setAttribute('popover', 'auto');
        if (wasOpen) menu.showPopover();
      }
      setWide(fits);
      if (fits) setMenuOpen(false);
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(inner);
    window.addEventListener('resize', scheduleMeasure);
    document.fonts?.ready.then(scheduleMeasure).catch(() => {});
    scheduleMeasure();

    const syncOpenState = () => setMenuOpen(menu.matches(':popover-open'));
    if (supportsPopover) menu.addEventListener('toggle', syncOpenState);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
      if (supportsPopover) menu.removeEventListener('toggle', syncOpenState);
    };
  }, []);

  useEffect(() => {
    if (nativePopover || !menuOpen) return;

    const dismiss = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (menuRef.current?.contains(target) || menuButtonRef.current?.contains(target)) return;
      setMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [menuOpen, nativePopover]);

  function closeMenu() {
    const menu = menuRef.current;
    if (nativePopover && menu?.matches(':popover-open')) menu.hidePopover();
    else setMenuOpen(false);
  }

  return (
    <header
      ref={headerRef}
      className={`${styles.nav} ${wide ? styles.wide : ''} ${alwaysVisible ? styles.alwaysVisible : ''}`}
      data-nav
    >
      <nav ref={innerRef} className={`${styles.inner} container`} aria-label="Main">
        <a href="/#top" className={styles.brand} aria-label="GDG Sri Lanka — home">
          <span className={styles.lockupLg}><GdgLockup markProps={{ 'data-nav-mark': '' }} /></span>
        </a>
        <div className={styles.siteNav}>
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            popoverTarget="main-menu"
            popoverTargetAction="toggle"
            aria-controls="main-menu"
            aria-expanded={menuOpen}
            onClick={() => {
              if (!nativePopover) setMenuOpen((open) => !open);
            }}
          >
            <span className={styles.menuIcon} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className={styles.menuLabel}>Menu</span>
          </button>
          <ul
            ref={menuRef}
            id="main-menu"
            className={`${styles.links} ${!nativePopover && menuOpen ? styles.fallbackOpen : ''}`}
            popover={wide ? undefined : 'auto'}
          >
            <li className={styles.menuHeading}>
              <span>// explore</span>
              <strong>GDG Sri Lanka</strong>
            </li>
            {navLinks.map((link, index) => (
              <li key={link.url + link.label}>
                <a
                  href={link.url}
                  aria-current={link.url === currentPath ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span className={styles.menuIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.linkLabel}>{link.label}</span>
                  <span className={styles.linkArrow} aria-hidden="true">→</span>
                </a>
              </li>
            ))}
            <li className={styles.mobileJoin}>
              <a href={joinUrl} onClick={closeMenu}>Join the community</a>
            </li>
          </ul>
        </div>
        <div className={styles.actions}>
          <ThemeToggle />
          <a href={joinUrl} className={`btn btn-primary ${styles.join}`}>
            Join<span className={styles.long}>&nbsp;the community</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

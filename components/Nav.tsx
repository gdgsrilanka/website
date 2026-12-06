'use client';

import { useRef, useState } from 'react';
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
  const menuRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function openMenu() {
    menuRef.current?.showModal();
    setMenuOpen(true);
  }

  function closeMenu() {
    menuRef.current?.close();
    setMenuOpen(false);
  }

  return (
    <header
      className={`${styles.nav} ${alwaysVisible ? styles.alwaysVisible : ''}`}
      data-nav
    >
      <nav className={`${styles.inner} container`} aria-label="Main">
        <a href="/#top" className={styles.brand} aria-label="GDG Sri Lanka — home">
          <span className={styles.lockupLg}><GdgLockup markProps={{ 'data-nav-mark': '' }} /></span>
        </a>
        <div className={styles.siteNav}>
          <button
            type="button"
            className={styles.menuButton}
            aria-controls="main-menu"
            aria-expanded={menuOpen}
            onClick={openMenu}
          >
            <span className={styles.menuIcon} aria-hidden="true">
              <span />
              <span />
            </span>
            <span className={styles.menuLabel}>Menu</span>
          </button>
          <dialog
            ref={menuRef}
            id="main-menu"
            className={styles.menuDialog}
            aria-labelledby="main-menu-title"
            onClose={() => setMenuOpen(false)}
          >
            <div className={styles.menuShell}>
              <div className={styles.menuTop}>
                <a href="/#top" className={styles.menuBrand} onClick={closeMenu}>
                  <GdgLockup />
                </a>
                <button
                  type="button"
                  className={styles.closeButton}
                  aria-label="Close menu"
                  onClick={closeMenu}
                  autoFocus
                >
                  <span>Close</span>
                  <span className={styles.closeIcon} aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>
              </div>

              <ul className={styles.links}>
                <li className={styles.menuHeading}>
                  <span>// explore</span>
                  <strong id="main-menu-title">Find your place in the community.</strong>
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
                      <span className={styles.linkArrow} aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
                <li className={styles.mobileJoin}>
                  <a href={joinUrl} onClick={closeMenu}>Join the community <span aria-hidden="true">→</span></a>
                </li>
              </ul>

              <div className={styles.menuAccent} aria-hidden="true">
                <span /><span /><span /><span />
              </div>
            </div>
          </dialog>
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

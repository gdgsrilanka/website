import ThemeToggle from './ThemeToggle';
import { GdgLockup } from './Logo';
import { navLinks, joinUrl } from '@/data/site';
import styles from './Nav.module.css';

export default function Nav() {
  return (
    <header className={styles.nav} data-nav>
      <nav className={`${styles.inner} container`} aria-label="Main">
        <a href="#top" className={styles.brand} aria-label="GDG Sri Lanka — back to top">
          <span className={styles.lockupLg}><GdgLockup markProps={{ 'data-nav-mark': '' }} /></span>
        </a>
        <div className={styles.links}>
          {navLinks.map((l) => (
            <a key={l.url + l.label} href={l.url}>{l.label}</a>
          ))}
        </div>
        <div className={styles.actions}>
          <ThemeToggle />
          <a href={joinUrl} className="btn btn-primary">
            Join<span className={styles.long}> the community</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

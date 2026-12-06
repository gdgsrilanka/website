'use client';

import { useEffect, useState } from 'react';
import { GdgLockup } from './Logo';
import styles from './Preloader.module.css';

type Phase = 'loading' | 'leaving' | 'done';

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>('loading');

  useEffect(() => {
    const startedAt = performance.now();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minimumVisibleTime = reduceMotion ? 100 : 650;
    const exitDuration = reduceMotion ? 0 : 360;
    let hasFinished = false;
    let exitTimer = 0;
    let removeTimer = 0;

    const finish = () => {
      if (hasFinished) return;
      hasFinished = true;
      const remaining = Math.max(0, minimumVisibleTime - (performance.now() - startedAt));

      exitTimer = window.setTimeout(() => {
        setPhase('leaving');
        removeTimer = window.setTimeout(() => setPhase('done'), exitDuration);
      }, remaining);
    };

    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });

    const fallbackTimer = window.setTimeout(finish, 3000);

    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div className={`${styles.preloader} ${phase === 'leaving' ? styles.leaving : ''}`}>
      <div className={styles.content}>
        <div className={styles.brand}>
          <GdgLockup />
        </div>
        <progress className={styles.spinner} aria-label="Loading GDG Sri Lanka" />
        <p className={styles.label}>Loading GDG Sri Lanka</p>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import styles from './Preloader.module.css';

type Phase = 'loading' | 'leaving' | 'done';

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>('loading');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startedAt = performance.now();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const countDuration = reduceMotion ? 300 : 3000;
    const exitDuration = reduceMotion ? 0 : 520;
    let assetsReady = document.readyState === 'complete';
    let hasCompleted = false;
    let frame = 0;
    let exitTimer = 0;
    let removeTimer = 0;

    const markAssetsReady = () => {
      assetsReady = true;
    };

    if (!assetsReady) window.addEventListener('load', markAssetsReady, { once: true });

    const tick = (now: number) => {
      const elapsedRatio = Math.min(1, (now - startedAt) / countDuration);
      const easedRatio = elapsedRatio * elapsedRatio * (3 - 2 * elapsedRatio);
      const timedProgress = Math.min(100, Math.floor(easedRatio * 100));
      const nextProgress = assetsReady ? timedProgress : Math.min(95, timedProgress);
      setProgress((current) => Math.max(current, nextProgress));

      if (assetsReady && timedProgress >= 100 && !hasCompleted) {
        hasCompleted = true;
        setProgress(100);
        exitTimer = window.setTimeout(() => {
          setPhase('leaving');
          removeTimer = window.setTimeout(() => setPhase('done'), exitDuration);
        }, reduceMotion ? 80 : 320);
        return;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    const fallbackTimer = window.setTimeout(markAssetsReady, 4000);

    return () => {
      window.removeEventListener('load', markAssetsReady);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div className={`${styles.preloader} ${phase === 'leaving' ? styles.leaving : ''}`}>
      <div className={styles.content}>
        <div className={styles.lotus} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.lotusLayer} ${styles.outer}`}
            src="/images/lotus-outer-v2.png"
            alt=""
            width={900}
            height={900}
            decoding="async"
            fetchPriority="high"
            draggable={false}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.lotusLayer} ${styles.inner}`}
            src="/images/lotus-inner-v2.png"
            alt=""
            width={900}
            height={900}
            decoding="async"
            fetchPriority="high"
            draggable={false}
          />
        </div>
        <div className={styles.status} aria-hidden="true">
          <span className={styles.label}>Loading GDG Sri Lanka</span>
          <span className={styles.counter}>
            {progress}<span className={styles.percent}>%</span>
          </span>
        </div>
        <div className={styles.progressTrack} aria-hidden="true">
          <span
            className={styles.progressFill}
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <progress
          className="sr-only"
          value={progress}
          max={100}
          aria-label="Loading GDG Sri Lanka"
          aria-valuetext={`${progress}% loaded`}
        />
      </div>
    </div>
  );
}

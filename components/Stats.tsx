'use client';

import { useEffect, useRef, useState } from 'react';
import { stats, toneColor } from '@/data/site';
import styles from './Stats.module.css';

const numberFormatter = new Intl.NumberFormat('en-US');

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const element = valueRef.current;
    if (!element) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionPreference.matches) {
      setDisplayValue(value);
      return;
    }

    let animationFrame = 0;
    let started = false;
    setDisplayValue(0);

    const finishImmediately = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      setDisplayValue(value);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        const startedAt = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - startedAt) / 1_500, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(value * easedProgress));
          if (progress < 1) animationFrame = requestAnimationFrame(tick);
        };

        animationFrame = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    motionPreference.addEventListener('change', finishImmediately);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      motionPreference.removeEventListener('change', finishImmediately);
    };
  }, [value]);

  const finalValue = `${numberFormatter.format(value)}${suffix}`;

  return (
    <span ref={valueRef} className={styles.value}>
      <span className="sr-only">{finalValue}</span>
      <span aria-hidden="true">{numberFormatter.format(displayValue)}{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    const syncYear = () => setCurrentYear(new Date().getFullYear());
    syncYear();
    document.addEventListener('visibilitychange', syncYear);
    return () => document.removeEventListener('visibilitychange', syncYear);
  }, []);

  return (
    <section aria-label="Community in numbers" className={`container ${styles.wrap}`}>
      <div className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.label}>{s.label}</span>
            <span style={{ color: toneColor[s.tone] }}>
              <CountUp
                value={s.startYear && currentYear ? currentYear - s.startYear : s.value}
                suffix={s.suffix}
              />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

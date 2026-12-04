'use client';

import { useState } from 'react';
import Photo from './Photo';
import { pastEvents, yearFilters, toneColor } from '@/data/site';
import styles from './PastEvents.module.css';

export default function PastEvents() {
  const [year, setYear] = useState('All');
  const known = new Set(yearFilters);
  const shown = pastEvents.filter(
    (ev) => year === 'All' || ev.year === year || (year === 'Earlier' && !known.has(ev.year)),
  );

  return (
    <section id="archive" className={`container section ${styles.archive}`}>
      <div className="section-head">
        <p className="kicker">// from the archive</p>
        <h2 className="h2">Past events</h2>
        <p className="lede">Every DevFest, I/O Extended and IWD we&apos;ve run — with the photos, talks and people that made them.</p>
      </div>

      <div className={styles.filters} role="group" aria-label="Filter by year">
        {yearFilters.map((y) => (
          <button key={y} type="button" className={styles.filter} aria-pressed={y === year} onClick={() => setYear(y)}>
            {y}
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <div className={`grid ${styles.list}`}>
          {shown.map((ev) => (
            <article key={ev.title} className={styles.event}>
              <Photo src={ev.image} label="Add event photo" className={styles.photo} />
              <div className={styles.body}>
                <span className={styles.kind} style={{ color: toneColor[ev.tone] }}>// {ev.kind}</span>
                <h3>{ev.title}</h3>
                <p>{ev.meta}</p>
                <a href={ev.url ?? '#gallery'} className={`link-arrow ${styles.link}`}>View photos →</a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Add this year&apos;s events and photos here.</p>
      )}
    </section>
  );
}

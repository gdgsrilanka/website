'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import Countdown from './Countdown';
import { fetchCommunityEvents, type PublicCommunityEvent } from '@/lib/community';
import { formatCommunityDateRange } from '@/lib/community-date';
import styles from './Hero.module.css';

// Picks what to feature: an event happening now first, otherwise the soonest upcoming one.
function pickNext(events: PublicCommunityEvent[]) {
  const byStart = (a: PublicCommunityEvent, b: PublicCommunityEvent) => a.startDate.localeCompare(b.startDate);
  return (
    events.filter((e) => e.state === 'ongoing').sort(byStart)[0] ??
    events.filter((e) => e.state === 'upcoming').sort(byStart)[0] ??
    null
  );
}

// The hero's "next up" card, filled from the Community Admin events API.
export default function NextUp() {
  // undefined: still loading; null: nothing published (or the API is unreachable)
  const [event, setEvent] = useState<PublicCommunityEvent | null | undefined>(undefined);

  useEffect(() => {
    const controller = new AbortController();
    fetchCommunityEvents(controller.signal)
      .then((events) => setEvent(pickNext(events)))
      .catch(() => {
        if (!controller.signal.aborted) setEvent(null);
      });
    return () => controller.abort();
  }, []);

  if (event === undefined) {
    return (
      <div className={styles.next} aria-busy="true">
        <div className={styles.nextTop}>
          <span className={`kicker ${styles.nextKicker}`}>// next up</span>
        </div>
        <p className={`${styles.nextTitle} ${styles.nextLoading}`}>Loading the next event…</p>
        <span className={`${styles.skeleton}`} aria-hidden="true" />
      </div>
    );
  }

  if (event === null) {
    return (
      <div className={styles.next}>
        <div className={styles.nextTop}>
          <span className={`kicker ${styles.nextKicker}`}>// next up</span>
        </div>
        <p className={styles.nextTitle}>New events coming soon</p>
        <p className={styles.nextMeta}>Follow GDG Sri Lanka to hear first.</p>
        <a href="#events" className={`link-arrow ${styles.nextLink}`}>See events →</a>
      </div>
    );
  }

  const dates = formatCommunityDateRange(event.startDate, event.endDate);
  return (
    <div className={styles.next}>
      <div className={styles.nextTop}>
        <span className={`kicker ${styles.nextKicker}`}>// {event.state === 'ongoing' ? 'happening now' : 'next up'}</span>
        {event.state === 'ongoing' ? (
          <span className={`${styles.pill} ${styles.pillLive}`}>Live</span>
        ) : (
          <Countdown className={styles.pill} date={event.startDate} label={dates} />
        )}
      </div>
      <p className={styles.nextTitle}>{event.name}</p>
      <p className={styles.nextMeta}>
        <Icon name="calendar" size={18} />
        {dates}
        {event.venue && ` · ${event.venue}`}
      </p>
      <a href="#events" className={`link-arrow ${styles.nextLink}`}>Event details →</a>
    </div>
  );
}

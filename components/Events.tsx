'use client';

import { useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import {
  fetchCommunityEvents,
  registerCommunityMember,
  type PublicCommunityEvent,
  type RegisteredCommunityMember,
} from '@/lib/community';
import { formatCommunityDate } from '@/lib/community-date';
import { getCommunityAuth } from '@/lib/firebase';
import styles from './Events.module.css';

const TYPE_LABELS: Record<PublicCommunityEvent['type'], string> = {
  devfest: 'DevFest',
  'io-extended': 'I/O Extended',
  'build-with-ai': 'Build with AI',
  wtm: 'Women Techmakers',
  meetup: 'Meetup',
  other: 'Community event',
};

function membershipErrorMessage(error: unknown) {
  const code =
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof error.code === 'string'
      ? error.code
      : '';

  if (code === 'auth/popup-closed-by-user')
    return 'Google sign-in was closed before registration finished.';
  if (code === 'auth/popup-blocked')
    return 'Your browser blocked Google sign-in. Allow popups and try again.';
  if (code === 'auth/unauthorized-domain')
    return 'Google sign-in is not configured for this site yet.';
  if (error instanceof Error && !error.message.startsWith('Firebase:'))
    return error.message;
  return 'We could not register you. Please try again.';
}

export default function Events() {
  const [events, setEvents] = useState<Array<PublicCommunityEvent> | null>(null);
  const [eventsError, setEventsError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetchCommunityEvents(controller.signal)
      .then((value) => {
        setEvents(value);
        setEventsError('');
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setEvents([]);
        setEventsError(
          'Community events are temporarily unavailable. Please check back soon.',
        );
      });
    return () => controller.abort();
  }, []);

  return (
    <section id="events" className="band">
      <div className={`container ${styles.events}`}>
        <div className="section-head split">
          <div>
            <p className="kicker">// happening across our community</p>
            <h2 className="h2">Upcoming &amp; ongoing events</h2>
          </div>
          <p className={styles.intro}>
            Live from Community Admin, so newly published events appear here
            without a website rebuild.
          </p>
        </div>

        <div className={styles.feed}>
            {events === null ? (
              <p className={styles.empty}>Loading community events…</p>
            ) : eventsError ? (
              <p className={styles.error} role="status">
                {eventsError}
              </p>
            ) : events.length === 0 ? (
              <p className={styles.empty}>
                No upcoming events are published yet. Check back soon.
              </p>
            ) : (
              <ul className={styles.eventList} role="list">
                {events.map((event) => (
                  <li key={event.id} className={styles.eventCard}>
                    <div className={styles.tags}>
                      <span
                        className={`${styles.tag} ${
                          event.state === 'ongoing'
                            ? styles.ongoing
                            : styles.upcoming
                        }`}
                      >
                        {event.state === 'ongoing'
                          ? 'Happening now'
                          : 'Upcoming'}
                      </span>
                      <span className={styles.type}>{TYPE_LABELS[event.type]}</span>
                    </div>
                    <h3>{event.name}</h3>
                    <p className={styles.meta}>
                      <span>
                        <time dateTime={event.startDate}>
                          {formatCommunityDate(event.startDate)}
                        </time>
                        {event.endDate !== event.startDate && (
                          <>
                            <span aria-hidden="true"> – </span>
                            <time dateTime={event.endDate}>
                              {formatCommunityDate(event.endDate)}
                            </time>
                          </>
                        )}
                      </span>
                      {event.venue && <span>{event.venue}</span>}
                    </p>
                    {event.description && (
                      <p className={styles.description}>{event.description}</p>
                    )}
                    {event.actionUrl && (
                      <a
                        className={`btn btn-primary ${styles.action}`}
                        href={event.actionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {event.actionLabel === 'tickets'
                          ? 'Get tickets'
                          : 'More details'}
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
        </div>
      </div>
    </section>
  );
}

export function JoinCommunity() {
  return (
    <section id="join" className="band">
      <div className={`container ${styles.join}`}>
        <MemberRegistration />
      </div>
    </section>
  );
}

function MemberRegistration() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [member, setMember] =
    useState<RegisteredCommunityMember | null>(null);

  useEffect(
    () =>
      onAuthStateChanged(getCommunityAuth(), (account) => {
        setUser(account);
        setAuthLoading(false);
      }),
    [],
  );

  async function register() {
    setBusy(true);
    setError('');
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const account =
        user ?? (await signInWithPopup(getCommunityAuth(), provider)).user;
      setMember(await registerCommunityMember(account));
    } catch (registrationError) {
      setError(membershipErrorMessage(registrationError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside
      id="membership"
      className={styles.memberCard}
      aria-labelledby="membership-title"
    >
      <div className={styles.memberText}>
        <span className={styles.memberMark} aria-hidden="true">
          ✦
        </span>
        <p className={styles.memberEyebrow}>GDG Sri Lanka membership</p>
        <h2 id="membership-title">Join the community.</h2>
        <p className={styles.memberCopy}>
          Register once with Google so organizers and admins can recognize you in
          Community Admin.
        </p>
      </div>
      <div className={styles.memberAction}>
      {user && !member && (
        <p className={styles.account}>
          Signed in as <strong>{user.email}</strong>
        </p>
      )}
      {member ? (
        <p className={styles.success} role="status">
          You&apos;re registered, {member.displayName}. Welcome to the community!
        </p>
      ) : (
        <button
          type="button"
          className={`btn btn-primary ${styles.registerButton}`}
          disabled={authLoading || busy}
          onClick={register}
          aria-describedby="membership-privacy"
        >
          {busy
            ? 'Registering…'
            : user
              ? 'Register as a member'
              : 'Register with Google'}
          <span aria-hidden="true">→</span>
        </button>
      )}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <p id="membership-privacy" className={styles.privacy}>
        We save your verified Google name, email and profile photo.
      </p>
      </div>
    </aside>
  );
}

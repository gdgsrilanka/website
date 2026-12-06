'use client';

import { useEffect, useState } from 'react';
import { fetchCommunityTeam, type PublicCommunityTeamMember } from '@/lib/community';
import styles from './Team.module.css';

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default function Team() {
  const [team, setTeam] = useState<PublicCommunityTeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetchCommunityTeam(controller.signal)
      .then(setTeam)
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === 'AbortError') return;
        setError('Team profiles are temporarily unavailable.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <section id="team" className={`band ${styles.section}`}>
      <div className="container">
        <div className={`section-head ${styles.heading}`}>
          <p className="kicker">// the people behind the community</p>
          <h2 className="h2">Meet the team</h2>
          <p className="lede">Organizers building welcoming spaces for developers across Sri Lanka.</p>
        </div>

        {loading ? (
          <p className={styles.message} role="status">
            Loading the team…
          </p>
        ) : error ? (
          <p className={styles.message} role="status">
            {error}
          </p>
        ) : team.length === 0 ? (
          <p className={styles.message}>Team profiles are being updated.</p>
        ) : (
          <ul className={styles.grid} role="list">
            {team.map((member) => (
              <li key={member.id}>
                <article className={`card ${styles.card}`}>
                  <div className={styles.portrait}>
                    {member.photoUrl ? (
                      // Public profile images can come from any organizer-approved https host.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={member.photoUrl} alt="" width={320} height={320} loading="lazy" referrerPolicy="no-referrer" />
                    ) : (
                      <span aria-hidden="true">{initials(member.name)}</span>
                    )}
                  </div>
                  <div className={styles.copy}>
                    <h3>{member.name}</h3>
                    <p className={styles.role}>{member.role}</p>
                    {member.bio && <p>{member.bio}</p>}
                  </div>
                  {member.profileUrl && (
                    <a className={`link-arrow ${styles.link}`} href={member.profileUrl} target="_blank" rel="noreferrer" aria-label={`View ${member.name}'s profile`}>
                      View profile →
                    </a>
                  )}
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

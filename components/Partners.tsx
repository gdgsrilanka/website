'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';
import { fetchCommunityPartners, type PublicCommunityPartner } from '@/lib/community';
import styles from './Partners.module.css';

export default function Partners() {
  const [partners, setPartners] = useState<PublicCommunityPartner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetchCommunityPartners(controller.signal)
      .then(setPartners)
      .catch((requestError: unknown) => {
        if (requestError instanceof DOMException && requestError.name === 'AbortError') return;
        setError('Partner details are temporarily unavailable.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <section id="partners" className={`container ${styles.section}`}>
      <div className={`section-head ${styles.heading}`}>
        <p className={`kicker ${styles.kicker}`}>
          <span className={styles.headingIcon} aria-hidden="true">
            <Icon name="handshake" size={26} />
          </span>
          // building together
        </p>
        <h2 className="h2">Our Partners</h2>
        <p className="lede">
          Organizations helping Sri Lanka&apos;s developer community learn, connect and grow.
        </p>
      </div>

      {loading ? (
        <p className={styles.message} role="status">Loading partners…</p>
      ) : error ? (
        <p className={styles.message} role="status">{error}</p>
      ) : partners.length === 0 ? (
        <p className={styles.message}>Our partner lineup is being updated.</p>
      ) : (
        <ul className={styles.grid} role="list">
          {partners.map((partner) => (
            <li key={partner.id}>
              <article className={`card ${styles.card}`}>
                <div className={styles.logoFrame}>
                  {partner.logoUrl ? (
                    // Partner logos are organizer-approved images from the community admin.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={partner.logoUrl}
                      alt=""
                      width={360}
                      height={180}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className={styles.fallback} aria-hidden="true">
                      <Icon name="handshake" size={38} />
                    </span>
                  )}
                </div>
                <h3>{partner.name}</h3>
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

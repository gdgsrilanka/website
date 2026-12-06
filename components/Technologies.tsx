/* eslint-disable @next/next/no-img-element */
import { technologies } from '@/data/site';
import styles from './Technologies.module.css';

const tones = ['blue', 'red', 'yellow', 'green'] as const;
const tint = { blue: 'primary-tint', red: 'red-tint', yellow: 'yellow-tint', green: 'green-tint' } as const;

// Two-letter monogram for technologies that don't have a logo file yet.
const monogram = (name: string) =>
  name
    .replace(/&/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export default function Technologies() {
  return (
    <section id="technologies" className={`container ${styles.wrap}`}>
      <div className="section-head">
        <p className="kicker">// technologies we talk about</p>
        <h2 className="h2">The Google technologies our community builds with.</h2>
        <p className="lede">
          Talks, codelabs and study jams across the Google developer ecosystem — from AI and cloud to mobile and the web.
        </p>
      </div>
      <ul className={styles.grid}>
        {technologies.map((t, i) => (
          <li key={t.name} className={styles.item}>
            {t.logo ? (
              <span className={styles.logo}>
                <img src={t.logo} alt="" />
              </span>
            ) : (
              <span
                className={`${styles.logo} ${styles.mono} tone-${tones[i % tones.length]}`}
                style={{ background: `var(--${tint[tones[i % tones.length]]})` }}
                aria-hidden="true"
              >
                {monogram(t.name)}
              </span>
            )}
            <span className={styles.text}>
              <span className={styles.name}>{t.name}</span>
              <span className={styles.blurb}>{t.blurb}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

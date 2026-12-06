import Image from 'next/image';
import { technologies } from '@/data/site';
import styles from './Technologies.module.css';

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
      <ul className={styles.grid} role="list">
        {technologies.map((t) => (
          <li key={t.name} className={styles.item}>
            <div className={styles.logoStage} aria-hidden="true">
              {t.logoLabel ? (
                <div className={styles.markLockup}>
                  <Image
                    className={styles.mark}
                    src={t.logo.src}
                    width={t.logo.width}
                    height={t.logo.height}
                    alt=""
                  />
                  <span className={styles.brandName}>{t.logoLabel}</span>
                </div>
              ) : t.secondaryLogo ? (
                <div className={styles.logoPair}>
                  <Image
                    className={styles.pairedLogo}
                    src={t.logo.src}
                    width={t.logo.width}
                    height={t.logo.height}
                    alt=""
                  />
                  <span className={styles.divider} />
                  <Image
                    className={styles.pairedLogo}
                    src={t.secondaryLogo.src}
                    width={t.secondaryLogo.width}
                    height={t.secondaryLogo.height}
                    alt=""
                  />
                </div>
              ) : (
                <Image
                  className={styles.wordmark}
                  src={t.logo.src}
                  width={t.logo.width}
                  height={t.logo.height}
                  alt=""
                />
              )}
            </div>
            <div className={styles.text}>
              <h3 className={styles.name}>{t.name}</h3>
              <p className={styles.blurb}>{t.blurb}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

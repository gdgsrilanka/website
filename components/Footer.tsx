import { hashtags, footerLinks, chapters } from '@/data/site';
import { CommunityLogo } from './Logo';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.tagsBlock}>
          <p className="kicker">// tag it so we can find you</p>
          <div className={styles.tags}>
            {hashtags.map((t, i) => (
              <span key={t} className={`${styles.tag} ${i === 0 ? styles.hot : ''}`}>{t}</span>
            ))}
          </div>
        </div>
        <hr className={styles.rule} />
        <div className={styles.organisers}>
          <p className="kicker">Organised by</p>
          <div className={styles.logos}>
            {chapters.map((c) => (
              <CommunityLogo key={c.name} base={c.logo} name={c.name} height={c.logo.startsWith('women') ? 44 : 34} />
            ))}
          </div>
        </div>
        <hr className={styles.rule} />
        <div className={styles.cols}>
          {footerLinks.map((col) => (
            <div key={col.heading} className={styles.col}>
              <span className={styles.colHead}>{col.heading}</span>
              {col.links.map((l) => (
                <a key={l.label} href={l.url}>{l.label}</a>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.signOff}>
          <p className={`kicker ${styles.greet}`}>
            // <span className="sinhala">ආයුබෝවන්</span> · <span className="tamil">வணக்கம்</span> · welcome
          </p>
          <p className={styles.big}>
            Little island.
            <br />
            <span>Big ideas, built together.</span>
          </p>
        </div>
      </div>

      <div className={styles.art}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="scene-day" src="/images/footer-day.webp" loading="lazy"
          alt="Illustrated Sri Lankan landmarks by day: Lotus Tower, Galle lighthouse, Sigiriya, Ruwanwelisaya, Temple of the Tooth, Nine Arch Bridge and Adam's Peak" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="scene-night" src="/images/footer-night.webp" loading="lazy" alt="The same Sri Lankan landmarks at night under a crescent moon" />
      </div>

      <div className={styles.bar}>
        <div className={`container ${styles.barInner}`}>
          <span>GDG Sri Lanka · Made of community, in Sri Lanka.</span>
          <span>© {year} Google Developer Groups Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}

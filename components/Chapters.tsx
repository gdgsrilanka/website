import { chapters } from '@/data/site';
import { CommunityLogo } from './Logo';
import styles from './Chapters.module.css';

export default function Chapters() {
  return (
    <section id="chapters" className={`container section ${styles.chapters}`}>
      <div className="section-head">
        <p className="kicker">// one community, three chapters</p>
        <h2 className="h2">Our chapters</h2>
      </div>
      <div className={`grid ${styles.list}`}>
        {chapters.map((c) => (
          <article key={c.name} className={`card ${styles.chapter}`}>
            <h3 className={styles.logo}>
              <CommunityLogo base={c.logo} name={c.name} height={c.logo.startsWith('women') ? 44 : 34} />
            </h3>
            <p>{c.body}</p>
            <a href={c.url} className={`link-arrow ${styles.link}`}>Join chapter →</a>
          </article>
        ))}
      </div>
    </section>
  );
}

import Icon from './Icon';
import { involvement, joinUrl } from '@/data/site';
import styles from './GetInvolved.module.css';

export default function GetInvolved() {
  return (
    <section id="involved" className={`container ${styles.wrap}`}>
      <div id="join" className={styles.box}>
        <div className={styles.pitch}>
          <p className="kicker">// get involved</p>
          <h2 className={styles.title}>There&apos;s a seat for you.</h2>
          <p className={`lede ${styles.lede}`}>Join as a member, share what you know on stage, help run an event, or partner with us.</p>
          <a href={joinUrl} className={`btn btn-primary btn-lg ${styles.cta}`}>Join on GDG Community</a>
        </div>
        <div className={styles.ways}>
          {involvement.map((w) => (
            <a key={w.title} href={w.url} className={styles.way}>
              <span className={`tone-${w.tone} ${styles.wayIcon}`}><Icon name={w.icon} size={26} /></span>
              <span className={styles.wayTitle}>{w.title}</span>
              <span className={styles.wayBody}>{w.body}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

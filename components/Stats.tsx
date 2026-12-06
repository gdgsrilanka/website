import { stats, toneColor } from '@/data/site';
import styles from './Stats.module.css';

export default function Stats() {
  return (
    <section aria-label="Community in numbers" className={`container ${styles.wrap}`}>
      <div className={styles.stats}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.label}>{s.label}</span>
            <span className={styles.value} style={{ color: toneColor[s.tone] }}>{s.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

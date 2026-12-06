import Photo from './Photo';
import Icon from './Icon';
import Countdown from './Countdown';
import { nextEvent, upcoming, toneColor } from '@/data/site';
import styles from './Events.module.css';

export default function Events() {
  return (
    <section id="events" className="band">
      <div className={`container ${styles.events}`}>
        <div className="section-head split">
          <div>
            <p className="kicker">// coming up</p>
            <h2 className="h2">Upcoming events</h2>
          </div>
          <a href="#events" className="btn btn-outline">View all events</a>
        </div>

        <article className={styles.feature}>
          <Photo src={nextEvent.image || undefined} label="DevFest 2026 key visual" className={styles.featurePhoto} />
          <div className={styles.body}>
            <div className={styles.tags}>
              <span className={`${styles.tag} tone-blue`}>Flagship</span>
              <Countdown className={`${styles.tag} tone-yellow`} date={nextEvent.date} label={nextEvent.dateLabel} />
            </div>
            <h3>{nextEvent.title}</h3>
            <p className={styles.blurb}>{nextEvent.blurb}</p>
            <div className={styles.meta}>
              <span><Icon name="calendar" size={18} />{nextEvent.dateLabel}</span>
              <span><Icon name="pin" size={18} />{nextEvent.venue}</span>
            </div>
            <div className={styles.actions}>
              <a href={nextEvent.ticketUrl} className="btn btn-primary">Get tickets</a>
              <a href={nextEvent.scheduleUrl} className="btn btn-outline">See the schedule</a>
            </div>
          </div>
        </article>

        <div className={`grid ${styles.smallList}`}>
          {upcoming.map((e, i) => (
            <article key={i} className={styles.small}>
              <div className={styles.date}>
                <span className={styles.mon}>{e.month}</span>
                <span className={styles.day}>{e.day}</span>
              </div>
              <div className={styles.smallBody}>
                <span className={styles.kind} style={{ color: toneColor[e.tone] }}>{e.kind}</span>
                <span className={styles.smallTitle}>{e.title}</span>
                <span className={styles.smallMeta}>{e.meta}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

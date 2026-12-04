import Photo from './Photo';
import Icon from './Icon';
import Countdown from './Countdown';
import { nextEvent, joinUrl } from '@/data/site';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={`${styles.hero} container`}>
      <div className={styles.copy}>
        <p className={`kicker ${styles.greet}`}>
          // <span className="sinhala">ආයුබෝවන්</span> · <span className="tamil">வணக்கம்</span> · welcome
        </p>
        <h2 className={styles.title}>
          Sri Lanka&apos;s developers, <span>learning and building together.</span>
        </h2>
        <p className={styles.lede}>
          Google Developer Groups Sri Lanka is a volunteer-run community for anyone who builds with Google technologies — from
          first-time coders to engineering leads. Meetups, codelabs, study jams and DevFest, all year round.
        </p>
        <div className={styles.actions}>
          <a href="#events" className="btn btn-primary btn-lg">Upcoming events</a>
          <a href={joinUrl} className="btn btn-outline btn-lg">Become a member</a>
        </div>
      </div>

      <div className={styles.collage}>
        <Photo className={styles.c1} label="Hero photo · DevFest crowd" />
        <Photo className={styles.c2} label="Speaker on stage" />
        <Photo className={styles.c3} label="Codelab / hands-on" />
        <div className={styles.next}>
          <div className={styles.nextTop}>
            <span className={`kicker ${styles.nextKicker}`}>// next up</span>
            <Countdown className={styles.pill} date={nextEvent.date} label={nextEvent.dateLabel} />
          </div>
          <p className={styles.nextTitle}>{nextEvent.title}</p>
          <p className={styles.nextMeta}>
            <Icon name="calendar" size={18} />
            {nextEvent.dateLabel} · {nextEvent.venue}
          </p>
          <a href={nextEvent.ticketUrl} className={`link-arrow ${styles.nextLink}`}>Get your ticket →</a>
        </div>
      </div>
    </section>
  );
}

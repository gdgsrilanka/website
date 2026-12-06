import Photo from './Photo';
import NextUp from './NextUp';
import { joinUrl } from '@/data/site';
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
        <Photo
          className={styles.c1}
          src="/images/gallery/devfest-2025-group.webp"
          label="The community at DevFest Sri Lanka 2025"
          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 60vw, 32vw"
          preload
        />
        <Photo
          className={styles.c2}
          src="/images/gallery/build-with-ai-2025-speaker.webp"
          label="A talk at Build with AI Sri Lanka 2025"
          sizes="(max-width: 1100px) 40vw, 18vw"
        />
        <Photo
          className={styles.c3}
          src="/images/gallery/devfest-2024-codelabs.webp"
          label="Codelabs at DevFest Sri Lanka 2024"
          sizes="(max-width: 1100px) 40vw, 22vw"
        />
        <NextUp />
      </div>
    </section>
  );
}

import Icon from './Icon';
import { whatWeDo } from '@/data/site';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={`container ${styles.about}`}>
      <div className="section-head">
        <p className="kicker">// what we do</p>
        <h2 className="h2">A place to learn from peers, not just from slides.</h2>
        <p className="lede">
          We bring developers, designers and students together around Android, Web, Cloud, AI, Firebase and Flutter — through
          hands-on sessions run by the community, for the community.
        </p>
      </div>
      <div className={`grid ${styles.cards}`}>
        {whatWeDo.map((w) => (
          <article key={w.title} className="card">
            <span className={`icon-tile tone-${w.tone}`}><Icon name={w.icon} /></span>
            <h3>{w.title}</h3>
            <p>{w.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

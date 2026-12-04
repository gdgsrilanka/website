import Photo from './Photo';
import { gallery } from '@/data/site';
import styles from './Gallery.module.css';

export default function Gallery() {
  return (
    <section id="gallery" className="band">
      <div className={`container ${styles.gallery}`}>
        <div className="section-head split">
          <div>
            <p className="kicker">// memories</p>
            <h2 className="h2">Moments from the community</h2>
          </div>
          <a href="#gallery" className="btn btn-outline">Open full gallery</a>
        </div>
        <div className={styles.grid}>
          {gallery.map((g) => (
            <Photo
              key={g.label}
              as="figure"
              src={g.image}
              label={g.label}
              className={styles.item}
              style={{ gridColumn: `span ${g.span[0]}`, gridRow: `span ${g.span[1]}` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

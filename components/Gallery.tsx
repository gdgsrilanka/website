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
          <a
            href="https://www.facebook.com/GDGSriLanka/photos_albums"
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            See all albums
          </a>
        </div>
        <div className={styles.grid}>
          {gallery.map((g) => (
            <a
              key={g.image}
              href={g.url}
              className={styles.item}
              style={{ gridColumn: `span ${g.span[0]}`, gridRow: `span ${g.span[1]}` }}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${g.label} in the official Facebook album`}
            >
              <Photo
                as="figure"
                src={g.image}
                label={g.label}
                className={styles.photo}
                sizes={
                  g.span[0] === 2
                    ? '(max-width: 600px) 100vw, (max-width: 900px) 100vw, 66vw'
                    : '(max-width: 600px) 50vw, (max-width: 900px) 50vw, 33vw'
                }
              />
            </a>
          ))}
        </div>
        <p className={styles.credit}>
          Photos from the latest official GDG Sri Lanka event albums. Photography credits
          and full-resolution originals are available on Facebook.
        </p>
      </div>
    </section>
  );
}

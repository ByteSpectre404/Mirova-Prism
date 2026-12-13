import { NOT_FOUND_COPY } from '../../content/copy';
import styles from './NotFound.module.css';

interface NotFoundProps {
  onBackHome: () => void;
}

export function NotFound({ onBackHome }: NotFoundProps) {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.inner}>
        <svg viewBox="0 0 180 110" className={styles.prismMark} fill="none" aria-hidden="true">
          <polygon points="90,14 148,96 32,96" stroke="#20262C" strokeWidth="2" />
          <line x1="8" y1="62" x2="54" y2="62" stroke="#20262C" strokeWidth="1.5" />
        </svg>
        <p className={styles.code}>404</p>
        <h1 className="type-display">{NOT_FOUND_COPY.title}</h1>
        <p className={`${styles.body} type-body`}>{NOT_FOUND_COPY.body}</p>
        <a
          href="/"
          className={`${styles.cta} squircle`}
          onClick={(event) => {
            event.preventDefault();
            onBackHome();
          }}
        >
          {NOT_FOUND_COPY.cta}
        </a>
      </div>
    </main>
  );
}

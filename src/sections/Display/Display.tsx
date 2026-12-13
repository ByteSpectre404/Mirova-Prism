import { useId, useState } from 'react';
import { DISPLAY_COPY } from '../../content/copy';
import { SunIcon } from '../../components/Icons/Icons';
import styles from './Display.module.css';

export function Display() {
  const [outdoors, setOutdoors] = useState(false);
  const headingId = useId();

  return (
    <section
      id="display"
      className={`${styles.section} ${outdoors ? styles.outdoors : ''}`}
      aria-labelledby={headingId}
    >
      <div className={styles.container}>
        <div className={styles.bentoCard}>
          <div className={styles.copyCol}>
            <h2 id={headingId} className="type-headline">
              {DISPLAY_COPY.title}
            </h2>
            <p className={`${styles.body} type-body`}>{DISPLAY_COPY.body}</p>

            <div className={styles.toggleBox}>
              <button
                type="button"
                className={`${styles.toggleBtn} squircle`}
                aria-pressed={outdoors}
                onClick={() => setOutdoors((prev) => !prev)}
              >
                <SunIcon />
                <span>{outdoors ? DISPLAY_COPY.toggleOutdoor : DISPLAY_COPY.toggleIndoor}</span>
              </button>

              <div className={styles.nitsMeter} aria-live="polite">
                <div className={styles.nitsLabelRow}>
                  <span>{DISPLAY_COPY.peakLabel}</span>
                  <span>{outdoors ? '5,000 nits active' : '650 nits indoor'}</span>
                </div>
                <div className={styles.nitsTrack}>
                  <div
                    className={styles.nitsBar}
                    style={{ width: outdoors ? '100%' : '22%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={styles.phonesCol}>
            <div className={styles.comparisonPair}>
              <figure className={styles.phoneFigure}>
                <div className={`${styles.simScreen} ${styles.conventionalScreen} ${outdoors ? styles.washedOut : ''} squircle`}>
                  <div className={styles.screenHeader}>12:14 · Clear sky</div>
                  <svg viewBox="0 0 180 180" className={styles.routeSvg} aria-hidden="true">
                    <path d="M18 32 H162 M18 88 H162 M18 142 H162 M58 14 V166 M124 14 V166" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2" />
                    <path d="M58 158 V88 H124 V32" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="58" cy="158" r="5" fill="currentColor" />
                    <circle cx="124" cy="32" r="5" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                  <div className={styles.screenMap}>
                    <span className={styles.mapStreet} />
                    <span className={styles.mapStreetAlt} />
                    <p className={styles.mapTitle}>Turn left on Alder Ave</p>
                    <p className={styles.mapMeta}>420 m · 6 min walk</p>
                  </div>
                </div>
                <figcaption className={styles.caption}>{DISPLAY_COPY.conventionalLabel}</figcaption>
              </figure>

              <figure className={styles.phoneFigure}>
                <div className={`${styles.simScreen} ${styles.prismScreen} ${outdoors ? styles.prismBoosted : ''} squircle`}>
                  <div className={styles.screenHeader}>12:14 · Clear sky</div>
                  <svg viewBox="0 0 180 180" className={styles.routeSvg} aria-hidden="true">
                    <path d="M18 32 H162 M18 88 H162 M18 142 H162 M58 14 V166 M124 14 V166" stroke="currentColor" strokeOpacity="0.22" strokeWidth="2" />
                    <path d="M58 158 V88 H124 V32" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="58" cy="158" r="5" fill="currentColor" />
                    <circle cx="124" cy="32" r="5" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                  <div className={styles.screenMap}>
                    <span className={styles.mapStreet} />
                    <span className={styles.mapStreetAlt} />
                    <p className={styles.mapTitle}>Turn left on Alder Ave</p>
                    <p className={styles.mapMeta}>420 m · 6 min walk</p>
                  </div>
                </div>
                <figcaption className={styles.caption}>{DISPLAY_COPY.prismLabel}</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

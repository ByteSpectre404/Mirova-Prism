import type { CSSProperties } from 'react';
import type { FinishId, ModelId } from '../../content/brand';
import type { TiltVector } from '../../hooks/usePointerTilt';
import styles from './PhoneFallback.module.css';

interface PhoneFallbackProps {
  model: ModelId;
  finish: FinishId;
  tilt: TiltVector;
  showFront?: boolean;
}

export function PhoneFallback({
  model,
  finish,
  tilt,
  showFront = false,
}: PhoneFallbackProps) {
  const style = {
    '--tilt-x': tilt.x.toFixed(3),
    '--tilt-y': tilt.y.toFixed(3),
  } as CSSProperties;

  return (
    <div className={styles.stage} style={style} aria-hidden="true">
      <div
        className={[
          styles.chassis,
          model === 'prism-1-max' ? styles.chassisMax : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className={`${styles.backGlass} ${styles[finish]}`}>
          {!showFront ? (
            <>
              <div className={styles.grooves} />
              <div className={styles.sheen} />
              <div className={styles.island}>
                <span className={styles.lens} />
                <span className={styles.lens} />
                <span className={styles.lens} />
                <span className={styles.flash} />
              </div>
              <div className={styles.mark}>Mirova</div>
            </>
          ) : (
            <div className={styles.frontDisplay}>
              <div className={styles.earpiece} />
              <div className={styles.screenTime}>09:41</div>
              <div className={styles.screenCaption}>Prism LTPO · 5,000 nits</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

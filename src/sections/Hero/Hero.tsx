import { BRAND, FINISHES, type FinishId, type ModelId } from '../../content/brand';
import { HERO_COPY } from '../../content/copy';
import { formatLkr, getPriceLkr } from '../../lib/pricing';
import type { TiltVector } from '../../hooks/usePointerTilt';
import { DeviceViewport } from '../../components/DeviceViewport/DeviceViewport';
import styles from './Hero.module.css';

interface HeroProps {
  model: ModelId;
  finish: FinishId;
  tilt: TiltVector;
  webglEnabled: boolean;
  onChangeFinish: (finish: FinishId) => void;
}

export function Hero({
  model,
  finish,
  tilt,
  webglEnabled,
  onChangeFinish,
}: HeroProps) {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <div className={styles.copyBlock}>
          <p className={styles.seriesName}>
            {BRAND.company} {BRAND.series}
          </p>
          <h1 id="hero-heading" className={`${styles.headline} type-display`}>
            {HERO_COPY.headlineLine1} {HERO_COPY.headlineLine2} {HERO_COPY.headlineLine3}
          </h1>
          <p className={`${styles.subhead} type-body`}>
            {HERO_COPY.subhead} Starting at {formatLkr(getPriceLkr('prism-1', '256 GB'))}.
          </p>

          <div className={styles.actions}>
            <a href="#reserve" className={styles.primaryBtn}>
              {HERO_COPY.primaryCta}
            </a>
            <a href="#finish" className={styles.secondaryBtn}>
              {HERO_COPY.secondaryCta}
            </a>
          </div>
        </div>

        <div className={`${styles.showcaseCard} ${styles[`stage_${finish}`]}`}>
          <div className={styles.deviceBox}>
            <DeviceViewport
              model={model}
              finish={finish}
              tilt={tilt}
              webglEnabled={webglEnabled}
              baseRotationY={-0.28}
              baseRotationX={0.07}
              continuous
              cameraZ={2.75}
              label="Mirova Prism back panel showing spectral diffraction light shifting with viewing angle"
            />
          </div>

          <div className={styles.swatchBar}>
            <div className={styles.swatchPill} role="radiogroup" aria-label="Choose hero finish">
              {FINISHES.map((item) => {
                const selected = item.id === finish;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={item.name}
                    className={`${styles.swatchBtn} ${selected ? styles.swatchBtnActive : ''}`}
                    onClick={() => onChangeFinish(item.id)}
                  >
                    <span className={`${styles.swatchDot} ${styles[`dot_${item.id}`]}`} />
                    <span className={styles.swatchName}>{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { useEffect, useState } from 'react';
import { BRAND } from '../../content/brand';
import styles from './IntroBeam.module.css';

interface IntroBeamProps {
  reducedMotion: boolean;
}

const SESSION_KEY = 'mirova_prism_intro_played';

export function IntroBeam({ reducedMotion }: IntroBeamProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (reducedMotion || typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;

    const dismiss = () => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // storage unavailable
      }
    };

    const timer = window.setTimeout(dismiss, 2200);
    const onKey = () => dismiss();
    const onPointer = () => dismiss();

    window.addEventListener('keydown', onKey, { once: true });
    window.addEventListener('pointerdown', onPointer, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={styles.overlay}
      role="presentation"
      aria-hidden="true"
      onClick={() => setVisible(false)}
    >
      <div className={styles.stage}>
        <div className={styles.beam} />
        <svg className={styles.prism} viewBox="0 0 120 110" fill="none">
          <polygon
            points="60,10 108,96 12,96"
            stroke="#E6E9EC"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        <div className={styles.dispersion}>
          <span className={styles.ray} style={{ '--ray-color': 'var(--spectrum-1)', '--ray-angle': '-14deg' } as React.CSSProperties} />
          <span className={styles.ray} style={{ '--ray-color': 'var(--spectrum-2)', '--ray-angle': '-7deg' } as React.CSSProperties} />
          <span className={styles.ray} style={{ '--ray-color': 'var(--spectrum-3)', '--ray-angle': '0deg' } as React.CSSProperties} />
          <span className={styles.ray} style={{ '--ray-color': 'var(--spectrum-4)', '--ray-angle': '7deg' } as React.CSSProperties} />
          <span className={styles.ray} style={{ '--ray-color': 'var(--spectrum-5)', '--ray-angle': '14deg' } as React.CSSProperties} />
        </div>
        <div className={styles.wordmark}>
          {BRAND.company} {BRAND.series}
        </div>
      </div>
      <span className={styles.skipHint}>Click or press any key to skip</span>
    </div>
  );
}
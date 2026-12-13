import { useEffect, useState } from 'react';
import { FINISHES, MODELS } from '../../content/brand';
import { formatLkr, getPriceLkr, type DeviceConfiguration } from '../../lib/pricing';
import styles from './FloatingPill.module.css';

interface FloatingPillProps {
  config: DeviceConfiguration;
}

export function FloatingPill({ config }: FloatingPillProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const configuratorEl = document.getElementById('configurator');
      const reserveEl = document.getElementById('reserve');
      const pastHero = window.scrollY > 520;
      let hideForSection = false;
      if (configuratorEl) {
        const cfgRect = configuratorEl.getBoundingClientRect();
        if (cfgRect.top < window.innerHeight * 0.75 && cfgRect.bottom > 120) {
          hideForSection = true;
        }
      }
      if (reserveEl) {
        const resRect = reserveEl.getBoundingClientRect();
        if (resRect.top < window.innerHeight * 0.8) {
          hideForSection = true;
        }
      }
      setVisible(pastHero && !hideForSection);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const modelName = MODELS[config.model].name;
  const finishName = FINISHES.find((f) => f.id === config.finish)?.name ?? config.finish;
  const priceLabel = formatLkr(getPriceLkr(config.model, config.storage));

  return (
    <div
      className={`${styles.dock} ${visible ? styles.dockVisible : ''}`}
      aria-hidden={!visible}
    >
      <div className={styles.pill}>
        <a href="#configurator" className={styles.summary} tabIndex={visible ? 0 : -1}>
          <span className={styles.model}>{modelName}</span>
          <span className={styles.meta}>
            {finishName} · {priceLabel}
          </span>
        </a>
        <a href="#reserve" className={styles.cta} tabIndex={visible ? 0 : -1}>
          Reserve
        </a>
      </div>
    </div>
  );
}

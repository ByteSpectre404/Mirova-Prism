import { lazy, Suspense, useEffect, useState } from 'react';
import type { FinishId, ModelId } from '../../content/brand';
import type { TiltVector } from '../../hooks/usePointerTilt';
import { PhoneFallback } from '../PhoneFallback/PhoneFallback';
import styles from './DeviceViewport.module.css';

const LazyPhoneStage = lazy(() => import('../../three/PhoneStage'));

interface DeviceViewportProps {
  model: ModelId;
  finish: FinishId;
  tilt: TiltVector;
  webglEnabled: boolean;
  baseRotationY?: number;
  baseRotationX?: number;
  continuous?: boolean;
  cameraZ?: number;
  label: string;
}

export function DeviceViewport({
  model,
  finish,
  tilt,
  webglEnabled,
  baseRotationY = -0.32,
  baseRotationX = 0.08,
  continuous = false,
  cameraZ = 2.55,
  label,
}: DeviceViewportProps) {
  const [hydratedAfterPaint, setHydratedAfterPaint] = useState(false);

  useEffect(() => {
    if (!webglEnabled) {
      setHydratedAfterPaint(false);
      return;
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setHydratedAfterPaint(true), { timeout: 600 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setHydratedAfterPaint(true), 120);
    return () => window.clearTimeout(timer);
  }, [webglEnabled]);

  const showFront = Math.abs(baseRotationY) > Math.PI * 0.5;

  return (
    <div className={styles.viewport} role="img" aria-label={label}>
      {webglEnabled && hydratedAfterPaint ? (
        <Suspense
          fallback={
            <PhoneFallback model={model} finish={finish} tilt={tilt} showFront={showFront} />
          }
        >
          <LazyPhoneStage
            model={model}
            finish={finish}
            tilt={tilt}
            baseRotationY={baseRotationY}
            baseRotationX={baseRotationX}
            continuous={continuous}
            cameraZ={cameraZ}
            className={styles.canvasWrap}
          />
        </Suspense>
      ) : (
        <PhoneFallback model={model} finish={finish} tilt={tilt} showFront={showFront} />
      )}
    </div>
  );
}

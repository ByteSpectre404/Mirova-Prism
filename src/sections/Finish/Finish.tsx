import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import type { FinishId, ModelId } from '../../content/brand';
import { FINISH_COPY } from '../../content/copy';
import type { TiltVector } from '../../hooks/usePointerTilt';
import { DeviceViewport } from '../../components/DeviceViewport/DeviceViewport';
import { CloseIcon, MagnifierIcon } from '../../components/Icons/Icons';
import styles from './Finish.module.css';

interface FinishProps {
  model: ModelId;
  finish: FinishId;
  tilt: TiltVector;
  webglEnabled: boolean;
  reducedMotion: boolean;
  onJumpToSpec: (specId: string) => void;
}

export function Finish({
  model,
  finish,
  tilt,
  webglEnabled,
  reducedMotion,
  onJumpToSpec,
}: FinishProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(reducedMotion ? 1 : 0);
  const [macroOpen, setMacroOpen] = useState(false);
  const [loupePos, setLoupePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !pinRef.current) {
      setScrollProgress(1);
      return;
    }

    const mm = gsap.matchMedia();

    // Pinning only fits tablet/desktop viewports; stacked mobile sections are too tall.
    mm.add('(min-width: 768px)', () => {
      const state = { progress: 0 };
      gsap.to(state, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: pinRef.current,
          start: 'top top',
          end: '+=130%',
          scrub: 0.45,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
          },
        },
      });
    });

    mm.add('(max-width: 767px)', () => {
      const state = { progress: 0 };
      gsap.to(state, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: 0.45,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
          },
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const rotationY = reducedMotion ? -0.18 : Math.PI * (1 - scrollProgress) - 0.18 * scrollProgress;
  const calloutVisible = {
    grating: reducedMotion || scrollProgress >= 0.42,
    frame: reducedMotion || scrollProgress >= 0.58,
    island: reducedMotion || scrollProgress >= 0.72,
  };

  const handleLoupeKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 6;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setLoupePos((p) => ({ ...p, x: Math.min(88, p.x + step) }));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setLoupePos((p) => ({ ...p, x: Math.max(12, p.x - step) }));
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setLoupePos((p) => ({ ...p, y: Math.min(88, p.y + step) }));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setLoupePos((p) => ({ ...p, y: Math.max(12, p.y - step) }));
    }
  };

  return (
    <section
      id="finish"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="finish-heading"
    >
      <div ref={pinRef} className={styles.pinnedStage}>
        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <h2 id="finish-heading" className="type-headline">
              {FINISH_COPY.title}
            </h2>
            <p className={`${styles.body} type-body`}>{FINISH_COPY.body}</p>

            <div className={styles.controls}>
              <button
                type="button"
                className={`${styles.magnifierBtn} squircle`}
                aria-expanded={macroOpen}
                aria-controls="grating-macro-panel"
                onClick={() => setMacroOpen((open) => !open)}
              >
                {macroOpen ? <CloseIcon /> : <MagnifierIcon />}
                <span>{macroOpen ? FINISH_COPY.magnifierClose : FINISH_COPY.magnifierButton}</span>
              </button>
            </div>

            <div className={styles.calloutList}>
              {FINISH_COPY.callouts.map((callout) => {
                const isRevealed = calloutVisible[callout.id];
                return (
                  <a
                    key={callout.id}
                    href={`#${callout.specId}`}
                    className={`${styles.calloutLink} ${isRevealed ? styles.calloutVisible : ''}`}
                    onClick={(event) => {
                      event.preventDefault();
                      onJumpToSpec(callout.specId);
                    }}
                  >
                    <span className={styles.calloutTitle}>{callout.label}</span>
                    <span className={styles.calloutDetail}>{callout.detail}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <div className={styles.visualCol}>
            <div className={styles.deviceStage}>
              <DeviceViewport
                model={model}
                finish={finish}
                tilt={tilt}
                webglEnabled={webglEnabled}
                baseRotationY={rotationY}
                baseRotationX={0.06}
                continuous={!reducedMotion}
                cameraZ={2.5}
                label="Interactive rotation of Mirova Prism showing transition from display front to diffraction grating back"
              />

              <button
                type="button"
                className={`${styles.pinMarker} ${styles.pinIsland} ${
                  calloutVisible.island ? styles.pinActive : ''
                }`}
                onClick={() => onJumpToSpec('spec-camera-island')}
                aria-label="Inspect camera housing specification"
              >
                <span className={styles.pinDot} />
                <span className={styles.pinText}>Camera island</span>
              </button>

              <button
                type="button"
                className={`${styles.pinMarker} ${styles.pinGrating} ${
                  calloutVisible.grating ? styles.pinActive : ''
                }`}
                onClick={() => onJumpToSpec('spec-grating')}
                aria-label="Inspect diffraction grating specification"
              >
                <span className={styles.pinDot} />
                <span className={styles.pinText}>1,200 grooves/mm</span>
              </button>

              <button
                type="button"
                className={`${styles.pinMarker} ${styles.pinFrame} ${
                  calloutVisible.frame ? styles.pinActive : ''
                }`}
                onClick={() => onJumpToSpec('spec-frame')}
                aria-label="Inspect titanium frame specification"
              >
                <span className={styles.pinDot} />
                <span className={styles.pinText}>Titanium rail</span>
              </button>
            </div>

            {macroOpen && (
              <div
                id="grating-macro-panel"
                className={`${styles.macroPanel} squircle`}
                tabIndex={0}
                role="region"
                aria-label="Interactive diffraction grating micrograph. Use arrow keys or pointer to pan the loupe."
                onKeyDown={handleLoupeKey}
                onPointerMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const x = Math.max(10, Math.min(90, ((event.clientX - rect.left) / rect.width) * 100));
                  const y = Math.max(10, Math.min(90, ((event.clientY - rect.top) / rect.height) * 100));
                  setLoupePos({ x, y });
                }}
              >
                <svg
                  viewBox="0 0 600 320"
                  className={styles.macroSvg}
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="gratingRidges" width="24" height="320" patternUnits="userSpaceOnUse">
                      <polygon points="0,320 12,170 24,320" fill="#2A3138" />
                      <line x1="12" y1="170" x2="12" y2="320" stroke="#4D5761" strokeWidth="1" />
                    </pattern>
                    <clipPath id="loupeClip">
                      <circle cx={loupePos.x * 6} cy={loupePos.y * 3.2} r="88" />
                    </clipPath>
                  </defs>

                  <rect width="600" height="320" fill="#181D22" />
                  <rect width="600" height="320" fill="url(#gratingRidges)" opacity="0.65" />

                  <line x1="120" y1="18" x2={loupePos.x * 6} y2="178" stroke="#E6E9EC" strokeWidth="2.5" />

                  <g clipPath="url(#loupeClip)">
                    <rect width="600" height="320" fill="#14181C" />
                    <g transform={`translate(${loupePos.x * 6}, 178) scale(1.65) translate(${-loupePos.x * 6}, -178)`}>
                      <rect width="600" height="320" fill="url(#gratingRidges)" />
                    </g>
                    <line x1={loupePos.x * 6} y1="178" x2={loupePos.x * 6 - 110} y2="38" stroke="#6C4CF1" strokeWidth="3" />
                    <line x1={loupePos.x * 6} y1="178" x2={loupePos.x * 6 - 52} y2="24" stroke="#19C3D6" strokeWidth="3" />
                    <line x1={loupePos.x * 6} y1="178" x2={loupePos.x * 6 + 6} y2="20" stroke="#B7E34A" strokeWidth="3" />
                    <line x1={loupePos.x * 6} y1="178" x2={loupePos.x * 6 + 64} y2="28" stroke="#FFB23E" strokeWidth="3" />
                    <line x1={loupePos.x * 6} y1="178" x2={loupePos.x * 6 + 116} y2="46" stroke="#E8458B" strokeWidth="3" />
                  </g>

                  <circle
                    cx={loupePos.x * 6}
                    cy={loupePos.y * 3.2}
                    r="88"
                    fill="none"
                    stroke="#E6E9EC"
                    strokeWidth="2"
                  />
                  <text x="20" y="34" fill="#BFC6CD" fontSize="14" fontFamily="sans-serif">
                    833 nm groove pitch · 400x optical cross-section
                  </text>
                </svg>
                <p className={styles.macroCaption}>{FINISH_COPY.magnifierCaption}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

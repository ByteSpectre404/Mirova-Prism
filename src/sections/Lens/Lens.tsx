import { useId, useRef, useState } from 'react';
import { LENS_COPY } from '../../content/copy';
import styles from './Lens.module.css';

type SceneId = (typeof LENS_COPY.scenes)[number]['id'];

function ViewfinderScene({
  sceneId,
  variant,
  backgroundBlurPx,
}: {
  sceneId: SceneId;
  variant: 'prism' | 'legacy';
  backgroundBlurPx: number;
}) {
  const isLegacy = variant === 'legacy';
  const blurFilter = backgroundBlurPx > 0 ? `blur(${backgroundBlurPx}px)` : undefined;

  if (sceneId === 'rain') {
    return (
      <svg viewBox="0 0 900 540" className={styles.sceneSvg} aria-hidden="true">
        <defs>
          <linearGradient id={`rainSky-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isLegacy ? '#1a1e24' : '#0f141a'} />
            <stop offset="100%" stopColor={isLegacy ? '#2b3036' : '#18212b'} />
          </linearGradient>
        </defs>
        <rect width="900" height="540" fill={`url(#rainSky-${variant})`} />

        <g style={{ filter: blurFilter }}>
          <rect x="40" y="90" width="140" height="280" fill={isLegacy ? '#202429' : '#161e26'} />
          <rect x="200" y="60" width="160" height="310" fill={isLegacy ? '#24292e' : '#1b242d'} />
          <rect x="540" y="70" width="150" height="300" fill={isLegacy ? '#22262c' : '#182029'} />
          <rect x="710" y="100" width="150" height="270" fill={isLegacy ? '#1d2126' : '#141c23'} />

          <rect x="75" y="210" width="70" height="90" fill={isLegacy ? '#d5c6a3' : '#ffb23e'} opacity={isLegacy ? 0.55 : 0.85} />
          <rect x="575" y="180" width="80" height="105" fill={isLegacy ? '#9ab6ba' : '#19c3d6'} opacity={isLegacy ? 0.5 : 0.8} />
          <circle cx="290" cy="175" r="14" fill={isLegacy ? '#d9ced4' : '#e8458b'} opacity="0.82" />
          <circle cx="620" cy="130" r="10" fill={isLegacy ? '#d7dfcc' : '#b7e34a'} opacity="0.75" />

          <rect y="365" width="900" height="175" fill={isLegacy ? '#23262b' : '#10151b'} />
          <ellipse cx="110" cy="435" rx="34" ry="70" fill={isLegacy ? '#8f856e' : '#ffb23e'} opacity="0.32" />
          <ellipse cx="615" cy="445" rx="40" ry="75" fill={isLegacy ? '#657a7e' : '#19c3d6'} opacity="0.34" />
        </g>

        <g>
          <path
            d="M 330 285 Q 445 190 560 285 Z"
            fill={isLegacy ? '#343a40' : '#202830'}
            stroke={isLegacy ? '#586069' : '#d5dde5'}
            strokeWidth="2.5"
          />
          <line x1="445" y1="226" x2="445" y2="392" stroke="#bfc6cd" strokeWidth="3" strokeLinecap="round" />
          <path d="M 445 392 Q 445 408 430 408" fill="none" stroke="#bfc6cd" strokeWidth="3" strokeLinecap="round" />
          <circle cx="408" cy="272" r="2.2" fill="#e6e9ec" opacity={isLegacy ? 0.25 : 0.85} />
          <circle cx="482" cy="264" r="2" fill="#e6e9ec" opacity={isLegacy ? 0.25 : 0.85} />
          <circle cx="452" cy="248" r="1.8" fill="#e6e9ec" opacity={isLegacy ? 0.2 : 0.8} />
        </g>

        {isLegacy && (
          <rect width="900" height="540" fill="#525a63" opacity="0.16" />
        )}
      </svg>
    );
  }

  if (sceneId === 'harbor') {
    return (
      <svg viewBox="0 0 900 540" className={styles.sceneSvg} aria-hidden="true">
        <rect width="900" height="540" fill={isLegacy ? '#20242a' : '#0e1318'} />

        <g style={{ filter: blurFilter }}>
          <path
            d="M0 320 L90 250 L150 250 L150 290 L240 210 L320 210 L320 320 L580 320 L580 235 L665 235 L665 275 L760 190 L835 190 L835 320 L900 320 Z"
            fill={isLegacy ? '#2c3138' : '#182028'}
          />
          <circle cx="280" cy="240" r="9" fill={isLegacy ? '#d6ccb4' : '#ffb23e'} />
          <circle cx="620" cy="260" r="8" fill={isLegacy ? '#9ab6ba' : '#19c3d6'} />
          <circle cx="798" cy="220" r="10" fill={isLegacy ? '#d9ced4' : '#e8458b'} />
          <rect y="320" width="900" height="220" fill={isLegacy ? '#242930' : '#111820'} />
          <line x1="280" y1="340" x2="280" y2="510" stroke={isLegacy ? '#77705d' : '#ffb23e'} strokeWidth="8" opacity="0.4" />
          <line x1="620" y1="340" x2="620" y2="500" stroke={isLegacy ? '#5d7376' : '#19c3d6'} strokeWidth="6" opacity="0.4" />
        </g>

        <g>
          <rect x="395" y="275" width="110" height="265" rx="14" fill={isLegacy ? '#31363d' : '#1f262e'} stroke="#56606a" strokeWidth="2" />
          <path d="M385 330 Q450 358 515 330" fill="none" stroke={isLegacy ? '#757a80' : '#cbd2d9'} strokeWidth="10" strokeLinecap="round" />
          <path d="M385 352 Q450 380 515 352" fill="none" stroke={isLegacy ? '#656b72' : '#9ca5ae'} strokeWidth="9" strokeLinecap="round" />
        </g>

        {isLegacy && <rect width="900" height="540" fill="#636b73" opacity="0.18" />}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 900 540" className={styles.sceneSvg} aria-hidden="true">
      <rect width="900" height="540" fill={isLegacy ? '#23262b' : '#11161b'} />

      <g style={{ filter: blurFilter }}>
        <path
          d="M 80 540 L 80 210 Q 210 100 340 210 L 340 540 M 560 540 L 560 210 Q 690 100 820 210 L 820 540"
          fill="none"
          stroke={isLegacy ? '#3a3f47' : '#2a333d'}
          strokeWidth="16"
        />
        <circle cx="210" cy="235" r="24" fill={isLegacy ? '#d6ceb8' : '#ffb23e'} opacity={isLegacy ? 0.65 : 0.92} />
        <circle cx="690" cy="235" r="24" fill={isLegacy ? '#d6ceb8' : '#ffb23e'} opacity={isLegacy ? 0.65 : 0.92} />
        <ellipse cx="450" cy="480" rx="340" ry="45" fill={isLegacy ? '#2f343a' : '#1b222a'} />
      </g>

      <g>
        <rect x="412" y="290" width="76" height="210" rx="8" fill={isLegacy ? '#3b4047' : '#262e37'} />
        <polygon points="450,185 495,290 405,290" fill={isLegacy ? '#495059' : '#d5dce3'} />
        <polygon points="450,185 495,290 450,290" fill={isLegacy ? '#353a42' : '#7f8994'} />
      </g>

      {isLegacy && <rect width="900" height="540" fill="#5e666e" opacity="0.16" />}
    </svg>
  );
}

function IrisSvg({ fStop }: { fStop: number }) {
  const ratio = (fStop - 1.4) / (4.0 - 1.4);
  const holeRadius = 28 - ratio * 15;
  const bladeAngleOffset = ratio * 26;

  return (
    <svg viewBox="0 0 100 100" className={styles.irisSvg} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#0d1014" stroke="#47505a" strokeWidth="2" />
      <clipPath id="irisHousing">
        <circle cx="50" cy="50" r="43" />
      </clipPath>
      <g clipPath="url(#irisHousing)">
        {Array.from({ length: 6 }).map((_, index) => {
          const angle = index * 60 + bladeAngleOffset;
          return (
            <g
              key={index}
              className={styles.irisBlade}
              style={{ transform: `rotate(${angle}deg)`, transformOrigin: '50px 50px' }}
            >
              <path
                d={`M 50 ${50 - holeRadius} L 96 ${50 - holeRadius - 20} L 96 6 Z`}
                fill="#20262c"
                stroke="#6b747e"
                strokeWidth="1.2"
              />
            </g>
          );
        })}
      </g>
      <circle cx="50" cy="50" r={holeRadius} fill="none" stroke="#e6e9ec" strokeWidth="1.2" opacity="0.7" />
    </svg>
  );
}

export function Lens() {
  const [zoomIndex, setZoomIndex] = useState(1);
  const [apertureIndex, setApertureIndex] = useState(0);
  const [sceneId, setSceneId] = useState<SceneId>('rain');
  const [splitPercent, setSplitPercent] = useState(52);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const headingId = useId();

  const activeZoom = LENS_COPY.zoomLevels[zoomIndex] ?? LENS_COPY.zoomLevels[1]!;
  const activeAperture = LENS_COPY.apertures[apertureIndex] ?? LENS_COPY.apertures[0]!;

  const updateSplitFromClientX = (clientX: number) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const pct = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    setSplitPercent(Math.round(pct));
  };

  const handleSliderKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplitPercent((p) => Math.max(8, p - 4));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplitPercent((p) => Math.min(92, p + 4));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSplitPercent(8);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSplitPercent(92);
    }
  };

  return (
    <section id="lens" className={styles.section} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <div className={styles.titleBlock}>
            <h2 id={headingId} className="type-headline">
              {LENS_COPY.title}
            </h2>
            <p className={`${styles.body} type-body`}>{LENS_COPY.body}</p>
          </div>

          <div className={styles.sceneSwitch} role="group" aria-label="Night comparison scene">
            {LENS_COPY.scenes.map((scene) => (
              <button
                key={scene.id}
                type="button"
                className={`${styles.sceneBtn} ${sceneId === scene.id ? styles.sceneBtnActive : ''} squircle`}
                aria-pressed={sceneId === scene.id}
                onClick={() => setSceneId(scene.id)}
              >
                {scene.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.workstation}>
          <div className={styles.viewfinderWrap}>
            <div
              ref={frameRef}
              className={`${styles.viewfinder} squircle`}
              onPointerDown={(event) => {
                draggingRef.current = true;
                event.currentTarget.setPointerCapture(event.pointerId);
                updateSplitFromClientX(event.clientX);
              }}
              onPointerMove={(event) => {
                if (draggingRef.current) {
                  updateSplitFromClientX(event.clientX);
                }
              }}
              onPointerUp={(event) => {
                draggingRef.current = false;
                if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                  event.currentTarget.releasePointerCapture(event.pointerId);
                }
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
            >
              <div
                className={styles.zoomLayer}
                style={{ transform: `scale(${activeZoom.scale})` }}
              >
                <div className={styles.layerPrism}>
                  <ViewfinderScene
                    sceneId={sceneId}
                    variant="prism"
                    backgroundBlurPx={activeAperture.blurPx}
                  />
                </div>

                <div
                  className={styles.layerLegacy}
                  style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                >
                  <ViewfinderScene
                    sceneId={sceneId}
                    variant="legacy"
                    backgroundBlurPx={activeAperture.blurPx}
                  />
                </div>
              </div>

              <div className={styles.hudTop} aria-hidden="true">
                <span>Last-gen night mode</span>
                <span>{activeZoom.label} · {activeAperture.label}</span>
                <span>Prism night mode</span>
              </div>

              <div
                className={styles.divider}
                style={{ left: `${splitPercent}%` }}
                role="slider"
                tabIndex={0}
                aria-label="Compare last-gen night mode and Prism night mode"
                aria-valuemin={8}
                aria-valuemax={92}
                aria-valuenow={splitPercent}
                aria-valuetext={`${splitPercent}% last-gen comparison position`}
                onKeyDown={handleSliderKey}
              >
                <span className={styles.dividerKnob} aria-hidden="true" />
              </div>
            </div>

            <p className={styles.dragHint}>
              Drag the divider or focus it and use left/right arrow keys.
            </p>
          </div>

          <div className={styles.controlsPanel}>
            <div className={`${styles.controlCard} squircle`}>
              <div className={styles.controlHead}>
                <span className={styles.controlName}>Focal length</span>
                <span className={styles.controlReadout} aria-live="polite">
                  {activeZoom.factor} · {activeZoom.label}
                </span>
              </div>
              <div
                className={styles.dialRow}
                role="radiogroup"
                aria-label="Optical zoom dial"
              >
                {LENS_COPY.zoomLevels.map((zoom, idx) => (
                  <button
                    key={zoom.factor}
                    type="button"
                    role="radio"
                    aria-checked={idx === zoomIndex}
                    className={`${styles.dialBtn} ${idx === zoomIndex ? styles.dialBtnActive : ''} squircle`}
                    onClick={() => setZoomIndex(idx)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
                        event.preventDefault();
                        setZoomIndex((idx + 1) % LENS_COPY.zoomLevels.length);
                      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
                        event.preventDefault();
                        setZoomIndex(
                          (idx - 1 + LENS_COPY.zoomLevels.length) % LENS_COPY.zoomLevels.length
                        );
                      }
                    }}
                  >
                    {zoom.factor}
                  </button>
                ))}
              </div>
            </div>

            <div className={`${styles.controlCard} squircle`}>
              <div className={styles.irisRow}>
                <IrisSvg fStop={activeAperture.fStop} />
                <div className={styles.irisInfo}>
                  <div className={styles.controlHead}>
                    <span className={styles.controlName}>Mechanical iris</span>
                    <span className={styles.controlReadout} aria-live="polite">
                      {activeAperture.label}
                    </span>
                  </div>
                  <p className={styles.irisNote}>{activeAperture.note}</p>
                  <div className={styles.apertureButtons} role="radiogroup" aria-label="Aperture stop">
                    {LENS_COPY.apertures.map((ap, idx) => (
                      <button
                        key={ap.label}
                        type="button"
                        role="radio"
                        aria-checked={idx === apertureIndex}
                        className={`${styles.dialBtn} ${idx === apertureIndex ? styles.dialBtnActive : ''} squircle`}
                        onClick={() => setApertureIndex(idx)}
                        onKeyDown={(event) => {
                          if (event.key === 'ArrowRight') {
                            event.preventDefault();
                            setApertureIndex((idx + 1) % LENS_COPY.apertures.length);
                          } else if (event.key === 'ArrowLeft') {
                            event.preventDefault();
                            setApertureIndex(
                              (idx - 1 + LENS_COPY.apertures.length) % LENS_COPY.apertures.length
                            );
                          }
                        }}
                      >
                        {ap.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

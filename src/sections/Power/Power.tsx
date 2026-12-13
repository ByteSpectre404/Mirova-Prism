import { useId, useState } from 'react';
import { POWER_COPY } from '../../content/copy';
import styles from './Power.module.css';

// 6 am (0) to 6 am next day (24)
const HOURS = Array.from({ length: 25 }, (_, i) => i);

function getPrismCharge(hourOffset: number): number {
  if (hourOffset <= 16) {
    return Math.round(100 - (62 * Math.pow(hourOffset / 16, 1.04)));
  }
  return Math.max(8, Math.round(38 - ((hourOffset - 16) / 8) * 27));
}

function getTypicalCharge(hourOffset: number): number {
  const val = Math.round(100 - (100 * Math.pow(hourOffset / 15.2, 1.06)));
  return Math.max(0, val);
}

function formatHourLabel(hourOffset: number): string {
  const clock24 = (6 + hourOffset) % 24;
  if (clock24 === 0) return '12 am';
  if (clock24 === 12) return '12 pm';
  return clock24 > 12 ? `${clock24 - 12} pm` : `${clock24} am`;
}

export function Power() {
  const [hourOffset, setHourOffset] = useState(16);
  const headingId = useId();
  const sliderId = useId();

  const width = 760;
  const height = 280;
  const padX = 44;
  const padY = 26;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const toX = (h: number) => padX + (h / 24) * plotW;
  const toY = (pct: number) => padY + ((100 - pct) / 100) * plotH;

  const prismPath = HOURS.map((h, i) => `${i === 0 ? 'M' : 'L'} ${toX(h).toFixed(1)} ${toY(getPrismCharge(h)).toFixed(1)}`).join(' ');
  const typicalPath = HOURS.map((h, i) => `${i === 0 ? 'M' : 'L'} ${toX(h).toFixed(1)} ${toY(getTypicalCharge(h)).toFixed(1)}`).join(' ');

  const currentPrism = getPrismCharge(hourOffset);
  const currentTypical = getTypicalCharge(hourOffset);
  const timeLabel = formatHourLabel(hourOffset);
  const markerX = toX(hourOffset);

  return (
    <section id="power" className={styles.section} aria-labelledby={headingId}>
      <div id="highlights" className={styles.container}>
        <div className={styles.bentoMain}>
          <div className={styles.headerCol}>
            <h2 id={headingId} className="type-headline">
              {POWER_COPY.title}
            </h2>
            <p className={`${styles.body} type-body`}>{POWER_COPY.body}</p>
          </div>

          <div className={styles.chartCol}>
            <div className={styles.readoutRow} aria-live="polite">
              <p className={styles.readoutMain}>
                At {timeLabel} you&apos;d still have <strong>{currentPrism}%</strong>
              </p>
              <p className={styles.readoutCompare}>
                Typical flagship: {currentTypical}%
              </p>
            </div>

            <div className={`${styles.svgFrame} squircle`}>
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className={styles.chartSvg}
                role="img"
                aria-label={`24-hour battery discharge curve. At ${timeLabel}, Prism 1 has ${currentPrism}% remaining versus ${currentTypical}% on a typical flagship.`}
              >
                {[100, 50, 0].map((pct) => (
                  <g key={pct}>
                    <line
                      x1={padX}
                      y1={toY(pct)}
                      x2={width - padX}
                      y2={toY(pct)}
                      stroke="#bfc6cd"
                      strokeWidth="1"
                    />
                    <text x={8} y={toY(pct) + 4} fill="#4c5661" fontSize="12" fontFamily="sans-serif">
                      {pct}%
                    </text>
                  </g>
                ))}

                <path
                  d={typicalPath}
                  fill="none"
                  stroke="#8b949e"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />

                <path d={prismPath} fill="none" stroke="#20262c" strokeWidth="3.2" strokeLinejoin="round" />

                <line
                  x1={markerX}
                  y1={padY}
                  x2={markerX}
                  y2={height - padY}
                  stroke="#20262c"
                  strokeWidth="1"
                  opacity="0.45"
                />
                <circle cx={markerX} cy={toY(currentTypical)} r="5" fill="#8b949e" />
                <circle cx={markerX} cy={toY(currentPrism)} r="6.5" fill="#20262c" stroke="#e6e9ec" strokeWidth="2" />

                {[0, 6, 12, 16, 24].map((h) => (
                  <text
                    key={h}
                    x={toX(h)}
                    y={height - 4}
                    textAnchor="middle"
                    fill="#4c5661"
                    fontSize="12"
                    fontFamily="sans-serif"
                  >
                    {formatHourLabel(h)}
                  </text>
                ))}
              </svg>
            </div>

            <div className={styles.scrubberRow}>
              <label htmlFor={sliderId} className={styles.scrubberLabel}>
                {POWER_COPY.scrubberLabel}: {timeLabel}
              </label>
              <input
                id={sliderId}
                type="range"
                min={0}
                max={24}
                step={1}
                value={hourOffset}
                onChange={(event) => setHourOffset(Number(event.target.value))}
                className={styles.rangeInput}
              />
            </div>

            <div className={styles.legend}>
              <span className={styles.legendItem}>
                <span className={styles.swatchPrism} />
                {POWER_COPY.prismLabel}
              </span>
              <span className={styles.legendItem}>
                <span className={styles.swatchTypical} />
                {POWER_COPY.typicalLabel}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.bentoRow}>
          <div className={styles.bentoTile}>
            <p className={styles.tileMetric}>Helix H1 · 3 nm</p>
            <p className={styles.tileLabel}>8-core CPU, 12-core ray GPU, 45 TOPS neural engine</p>
          </div>
          <div className={styles.bentoTile}>
            <p className={styles.tileMetric}>1 to 144 Hz</p>
            <p className={styles.tileLabel}>LTPO OLED with 5,000 nits peak outdoor luminance</p>
          </div>
          <div className={styles.bentoTile}>
            <p className={styles.tileMetric}>7 years</p>
            <p className={styles.tileLabel}>OS upgrades, security updates, and modular back glass</p>
          </div>
        </div>
      </div>
    </section>
  );
}

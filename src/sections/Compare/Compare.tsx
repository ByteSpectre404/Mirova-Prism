import { useId, useState } from 'react';
import { COMPARE_COPY } from '../../content/copy';
import { COMPARE_ROWS } from '../../content/specs';
import styles from './Compare.module.css';

export function Compare() {
  const [onlyDiffs, setOnlyDiffs] = useState(false);
  const headingId = useId();

  const rows = onlyDiffs ? COMPARE_ROWS.filter((row) => row.differs) : COMPARE_ROWS;

  return (
    <section id="compare" className={styles.section} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.headerRow}>
          <h2 id={headingId} className="type-headline">
            {COMPARE_COPY.title}
          </h2>

          <button
            type="button"
            className={`${styles.diffBtn} ${onlyDiffs ? styles.diffBtnActive : ''} squircle`}
            aria-pressed={onlyDiffs}
            onClick={() => setOnlyDiffs((prev) => !prev)}
          >
            {COMPARE_COPY.diffToggleLabel}
          </button>
        </div>

        <div className={styles.tableCard}>
          <table className={styles.table}>
            <caption className="sr-only">Side-by-side comparison of Prism 1 and Prism 1 Max</caption>
            <thead className={styles.thead}>
              <tr>
                <th scope="col" className={styles.th}>
                  {COMPARE_COPY.colSpec}
                </th>
                <th scope="col" className={styles.th}>
                  {COMPARE_COPY.colPrism1}
                </th>
                <th scope="col" className={styles.th}>
                  {COMPARE_COPY.colPrism1Max}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className={styles.tr}>
                  <th scope="row" className={styles.rowLabel}>
                    {row.label}
                  </th>
                  <td data-label={COMPARE_COPY.colPrism1} className={styles.td}>
                    {row.prism1}
                  </td>
                  <td data-label={COMPARE_COPY.colPrism1Max} className={styles.td}>
                    {row.prism1Max}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

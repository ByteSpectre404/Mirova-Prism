import { useState, type CSSProperties } from 'react';
import { BRAND, FINISHES, MODELS } from '../../content/brand';
import { RESERVE_COPY } from '../../content/copy';
import { formatLkr, getPriceLkr } from '../../lib/pricing';
import type { ReservationRecord } from '../../lib/reservation';
import { CopyIcon, DownloadIcon } from '../../components/Icons/Icons';
import { downloadTicketPng } from './ticketCanvas';
import styles from './Reserve.module.css';

interface TicketCardProps {
  record: ReservationRecord;
  fallbackNotice: string | null;
  onReset: () => void;
}

export function TicketCard({ record, fallbackNotice, onReset }: TicketCardProps) {
  const [foilPos, setFoilPos] = useState({ x: 50, y: 50 });
  const [copied, setCopied] = useState(false);

  const modelName = MODELS[record.model].name;
  const finishName = FINISHES.find((f) => f.id === record.finish)?.name ?? record.finish;
  const priceLabel = formatLkr(getPriceLkr(record.model, record.storage));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(record.reservationNumber);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const foilStyle = {
    '--foil-x': `${foilPos.x}%`,
    '--foil-y': `${foilPos.y}%`,
  } as CSSProperties;

  return (
    <div className={styles.ticketWrap}>
      {fallbackNotice && (
        <p className={styles.fallbackNotice} role="status">
          {fallbackNotice}
        </p>
      )}

      <article
        className={`${styles.ticketCard} squircle`}
        style={foilStyle}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const x = Math.round(((event.clientX - rect.left) / rect.width) * 100);
          const y = Math.round(((event.clientY - rect.top) / rect.height) * 100);
          setFoilPos({ x, y });
        }}
        aria-label={`Reservation ticket ${record.reservationNumber}`}
      >
        <div className={styles.ticketFoilEdge} aria-hidden="true" />

        <div className={styles.ticketHeader}>
          <div>
            <p className={styles.ticketBrand}>
              {BRAND.company} {BRAND.series}
            </p>
            <h3 className={styles.ticketHeading}>{RESERVE_COPY.ticket.heading}</h3>
          </div>
          <span className={styles.ticketDate}>{BRAND.launchDateShort}</span>
        </div>

        <p className={styles.ticketNumber}>{record.reservationNumber}</p>

        <dl className={styles.ticketMetaGrid}>
          <div>
            <dt className={styles.ticketTerm}>Holder</dt>
            <dd className={styles.ticketDef}>{record.name}</dd>
          </div>
          <div>
            <dt className={styles.ticketTerm}>Configuration</dt>
            <dd className={styles.ticketDef}>
              {modelName} · {finishName} · {record.storage}
            </dd>
          </div>
          <div>
            <dt className={styles.ticketTerm}>Region</dt>
            <dd className={styles.ticketDef}>{record.country}</dd>
          </div>
          <div>
            <dt className={styles.ticketTerm}>Launch price</dt>
            <dd className={styles.ticketDef}>{priceLabel}</dd>
          </div>
        </dl>
      </article>

      <div className={styles.ticketActions}>
        <button
          type="button"
          className={`${styles.primarySubmit} squircle`}
          onClick={handleCopy}
        >
          <CopyIcon />
          <span>{copied ? RESERVE_COPY.ticket.copiedButton : RESERVE_COPY.ticket.copyButton}</span>
        </button>

        <button
          type="button"
          className={`${styles.secondaryAction} squircle`}
          onClick={() => downloadTicketPng(record)}
        >
          <DownloadIcon />
          <span>{RESERVE_COPY.ticket.downloadButton}</span>
        </button>

        <button type="button" className={styles.resetLink} onClick={onReset}>
          {RESERVE_COPY.ticket.newReservationButton}
        </button>
      </div>
    </div>
  );
}

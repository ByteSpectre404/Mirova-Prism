import { BRAND, type FinishId, type ModelId, type StorageOption } from '../content/brand';

const CHECK_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const RESERVATION_NUMBER_REGEX = new RegExp(`^${BRAND.reservationPrefix}-\\d{4,}-[A-Z2-9]{2}$`);

export interface ReservationRecord {
  reservationNumber: string;
  name: string;
  model: ModelId;
  finish: FinishId;
  storage: StorageOption;
  country: string;
  createdAt: string;
  source: 'server' | 'local';
}

export function generateReservationNumber(sequenceNumber: number, salt = ''): string {
  const safeSeq = Math.max(1, Math.floor(sequenceNumber));
  const padded = String(safeSeq).padStart(4, '0');

  let hash = safeSeq * 37 + 13;
  for (let i = 0; i < salt.length; i++) {
    hash = (hash * 31 + salt.charCodeAt(i)) >>> 0;
  }

  const first = CHECK_ALPHABET[hash % CHECK_ALPHABET.length] ?? 'K';
  const second = CHECK_ALPHABET[Math.floor(hash / CHECK_ALPHABET.length) % CHECK_ALPHABET.length] ?? '7';

  return `${BRAND.reservationPrefix}-${padded}-${first}${second}`;
}

export function isValidReservationNumber(value: string): boolean {
  return RESERVATION_NUMBER_REGEX.test(value.trim());
}

export function isHoneypotTriggered(website: unknown): boolean {
  return typeof website === 'string' && website.trim().length > 0;
}

export function buildHoneypotReservation(
  body: Partial<{
    name: unknown;
    model: ModelId;
    finish: FinishId;
    storage: StorageOption;
    country: unknown;
  }>,
  salt = 'honeypot'
) {
  return {
    reservationNumber: generateReservationNumber(9999, salt),
    name: typeof body.name === 'string' && body.name.trim() ? body.name.trim() : 'Guest',
    model: body.model ?? 'prism-1',
    finish: body.finish ?? 'spectrum',
    storage: body.storage ?? '256 GB',
    country:
      typeof body.country === 'string' && body.country.trim() ? body.country.trim() : 'Sri Lanka',
    createdAt: new Date().toISOString(),
  };
}

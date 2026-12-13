import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type { FinishId, ModelId, StorageOption } from '../src/content/brand';
import { generateReservationNumber } from '../src/lib/reservation';

export interface StoredReservation {
  reservationNumber: string;
  name: string;
  emailHash: string;
  country: string;
  model: ModelId;
  finish: FinishId;
  storage: StorageOption;
  newsletter: boolean;
  createdAt: string;
}

interface DatabaseShape {
  reservations: StoredReservation[];
}

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const DB_PATH = path.join(DATA_DIR, 'reservations.json');

let writeChain: Promise<void> = Promise.resolve();

function ensureDatabase(): DatabaseShape {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial: DatabaseShape = { reservations: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }

  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw) as DatabaseShape;
    if (!Array.isArray(parsed.reservations)) {
      return { reservations: [] };
    }
    return parsed;
  } catch {
    return { reservations: [] };
  }
}

function saveDatabase(data: DatabaseShape): void {
  const tempPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, DB_PATH);
}

function hashEmail(email: string): string {
  return crypto.createHash('sha256').update(email.toLowerCase().trim()).digest('hex');
}

export function getReservationCount(): number {
  const db = ensureDatabase();
  return db.reservations.length;
}

export async function createReservation(input: {
  name: string;
  email: string;
  country: string;
  model: ModelId;
  finish: FinishId;
  storage: StorageOption;
  newsletter: boolean;
}): Promise<{
  reservationNumber: string;
  name: string;
  model: ModelId;
  finish: FinishId;
  storage: StorageOption;
  country: string;
  createdAt: string;
}> {
  let result: {
    reservationNumber: string;
    name: string;
    model: ModelId;
    finish: FinishId;
    storage: StorageOption;
    country: string;
    createdAt: string;
  } | null = null;

  writeChain = writeChain.then(() => {
    const db = ensureDatabase();
    const nextSequence = db.reservations.length + 1;
    const reservationNumber = generateReservationNumber(nextSequence, input.name);
    const createdAt = new Date().toISOString();

    const record: StoredReservation = {
      reservationNumber,
      name: input.name,
      emailHash: hashEmail(input.email),
      country: input.country,
      model: input.model,
      finish: input.finish,
      storage: input.storage,
      newsletter: input.newsletter,
      createdAt,
    };

    db.reservations.push(record);
    saveDatabase(db);

    result = {
      reservationNumber,
      name: record.name,
      model: record.model,
      finish: record.finish,
      storage: record.storage,
      country: record.country,
      createdAt: record.createdAt,
    };
  });

  await writeChain;
  if (!result) {
    throw new Error('Failed to store reservation');
  }
  return result;
}

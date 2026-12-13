import { Router, type Request, type Response } from 'express';
import {
  normalizeReservationPayload,
  validateReservationInput,
  type ReservationInput,
} from '../../src/lib/validation';
import { createReservation, getReservationCount } from '../db';
import { buildHoneypotReservation, isHoneypotTriggered } from '../../src/lib/reservation';

export const reserveRouter = Router();

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (requestLog.size > 500) {
    for (const [key, stamps] of requestLog.entries()) {
      const fresh = stamps.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        requestLog.delete(key);
      } else {
        requestLog.set(key, fresh);
      }
    }
  }

  const timestamps = (requestLog.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

reserveRouter.get('/reserve/count', (_req: Request, res: Response) => {
  const count = getReservationCount();
  res.json({ count });
});

reserveRouter.post('/reserve', async (req: Request, res: Response) => {
  const clientIp = req.ip ?? 'unknown';
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      error: 'Too many reservation attempts. Wait a minute before trying again.',
    });
    return;
  }

  const body = (req.body ?? {}) as Partial<ReservationInput>;

  if (isHoneypotTriggered(body.website)) {
    res.status(201).json(buildHoneypotReservation(body, 'honeypot'));
    return;
  }

  const validation = validateReservationInput(normalizeReservationPayload(body));

  if (!validation.valid) {
    res.status(400).json({
      error: 'Check the highlighted fields and try again.',
      errors: validation.errors,
    });
    return;
  }

  try {
    const saved = await createReservation(validation.normalized);
    res.status(201).json(saved);
  } catch {
    res.status(500).json({
      error: 'Could not save your reservation on the server.',
    });
  }
});

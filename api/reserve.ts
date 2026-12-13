import type { IncomingMessage, ServerResponse } from 'node:http';
import {
  normalizeReservationPayload,
  validateReservationInput,
  type ReservationInput,
} from '../src/lib/validation';
import {
  buildHoneypotReservation,
  generateReservationNumber,
  isHoneypotTriggered,
} from '../src/lib/reservation';

let serverlessCounter = 1;

function sendJson(res: ServerResponse, statusCode: number, payload: unknown) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export default async function handler(
  req: IncomingMessage & { body?: Partial<ReservationInput> },
  res: ServerResponse
) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const body = req.body ?? {};
  if (isHoneypotTriggered(body.website)) {
    sendJson(res, 201, buildHoneypotReservation(body, 'bot'));
    return;
  }

  const validation = validateReservationInput(normalizeReservationPayload(body));
  if (!validation.valid) {
    sendJson(res, 400, { error: 'Validation failed', errors: validation.errors });
    return;
  }

  const seq = serverlessCounter++;
  sendJson(res, 201, {
    reservationNumber: generateReservationNumber(seq, validation.normalized.name),
    name: validation.normalized.name,
    model: validation.normalized.model,
    finish: validation.normalized.finish,
    storage: validation.normalized.storage,
    country: validation.normalized.country,
    createdAt: new Date().toISOString(),
  });
}

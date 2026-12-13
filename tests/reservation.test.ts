import { describe, expect, it } from 'vitest';
import {
  buildHoneypotReservation,
  generateReservationNumber,
  isHoneypotTriggered,
  isValidReservationNumber,
} from '../src/lib/reservation';

describe('reservation numbers and honeypot helpers', () => {
  it('generates formatted reservation codes', () => {
    const code = generateReservationNumber(1, 'Nadia Silva');
    expect(code).toMatch(/^PR1-0001-[A-Z2-9]{2}$/);
    expect(isValidReservationNumber(code)).toBe(true);
    expect(isValidReservationNumber('INVALID-001')).toBe(false);
  });

  it('pads sequence numbers cleanly', () => {
    expect(generateReservationNumber(42, 'test')).toMatch(/^PR1-0042-[A-Z2-9]{2}$/);
    expect(generateReservationNumber(10240, 'test')).toMatch(/^PR1-10240-[A-Z2-9]{2}$/);
  });

  it('detects honeypot submissions and builds dummy responses', () => {
    expect(isHoneypotTriggered('')).toBe(false);
    expect(isHoneypotTriggered('   ')).toBe(false);
    expect(isHoneypotTriggered('https://spam.example')).toBe(true);

    const dummy = buildHoneypotReservation({ name: 'Bot', country: 'Canada' });
    expect(isValidReservationNumber(dummy.reservationNumber)).toBe(true);
    expect(dummy.name).toBe('Bot');
    expect(dummy.country).toBe('Canada');
  });
});
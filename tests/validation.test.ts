import { describe, expect, it } from 'vitest';
import {
  normalizeReservationPayload,
  validateCountry,
  validateEmail,
  validateReservationInput,
} from '../src/lib/validation';

describe('reservation validation', () => {
  it('validates email addresses', () => {
    expect(validateEmail('asha@example.com')).toBe(true);
    expect(validateEmail('  asha+prism@mirova.lk  ')).toBe(true);
    expect(validateEmail('')).toBe(false);
    expect(validateEmail('not-an-email')).toBe(false);
    expect(validateEmail('user@localhost')).toBe(false);
  });

  it('validates supported countries case-insensitively', () => {
    expect(validateCountry('sri lanka')).toBe(true);
    expect(validateCountry('Japan')).toBe(true);
    expect(validateCountry('')).toBe(false);
    expect(validateCountry('Atlantis')).toBe(false);
  });

  it('accepts valid payloads and trims whitespace', () => {
    const result = validateReservationInput({
      name: '  Kavinda Perera  ',
      email: '  kavinda@example.com ',
      country: ' Sri Lanka ',
      model: 'prism-1',
      finish: 'spectrum',
      storage: '512 GB',
      newsletter: true,
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.normalized.name).toBe('Kavinda Perera');
    expect(result.normalized.email).toBe('kavinda@example.com');
  });

  it('rejects mismatched model and storage configurations', () => {
    const result = validateReservationInput(
      normalizeReservationPayload({
        name: 'Kavinda Perera',
        email: 'kavinda@example.com',
        country: 'Sri Lanka',
        model: 'prism-1-max',
        storage: '256 GB',
      })
    );

    expect(result.valid).toBe(false);
    expect(result.errors.configuration).toBeDefined();
  });
});
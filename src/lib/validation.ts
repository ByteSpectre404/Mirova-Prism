import { COUNTRIES, RESERVE_COPY } from '../content/copy';
import type { FinishId, ModelId, StorageOption } from '../content/brand';
import { isStorageValidForModel } from './pricing';

export interface ReservationInput {
  name: string;
  email: string;
  country: string;
  model: ModelId;
  finish: FinishId;
  storage: StorageOption;
  newsletter: boolean;
  website?: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  country?: string;
  configuration?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationErrors;
  normalized: ReservationInput;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VALID_FINISHES: readonly FinishId[] = ['spectrum', 'slate', 'frost'];
const VALID_MODELS: readonly ModelId[] = ['prism-1', 'prism-1-max'];

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length === 0 || trimmed.length > 254) {
    return false;
  }
  return EMAIL_REGEX.test(trimmed);
}

export function validateCountry(country: string): boolean {
  const trimmed = country.trim();
  if (trimmed.length === 0) {
    return false;
  }
  return COUNTRIES.some((item) => item.toLowerCase() === trimmed.toLowerCase());
}

export function validateReservationInput(input: ReservationInput): ValidationResult {
  const normalized: ReservationInput = {
    name: input.name.trim(),
    email: input.email.trim(),
    country: input.country.trim(),
    model: input.model,
    finish: input.finish,
    storage: input.storage,
    newsletter: Boolean(input.newsletter),
    website: input.website?.trim() ?? '',
  };

  const errors: ValidationErrors = {};

  if (normalized.name.length < 2 || normalized.name.length > 100) {
    errors.name = RESERVE_COPY.errors.nameEmpty;
  }

  if (!validateEmail(normalized.email)) {
    errors.email = RESERVE_COPY.errors.emailInvalid;
  }

  if (!validateCountry(normalized.country)) {
    errors.country = RESERVE_COPY.errors.countryEmpty;
  }

  if (
    !VALID_MODELS.includes(normalized.model) ||
    !VALID_FINISHES.includes(normalized.finish) ||
    !isStorageValidForModel(normalized.model, normalized.storage)
  ) {
    errors.configuration = 'Choose a valid model, finish, and storage combination.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalized,
  };
}

export function normalizeReservationPayload(body: Partial<ReservationInput>): ReservationInput {
  return {
    name: typeof body.name === 'string' ? body.name : '',
    email: typeof body.email === 'string' ? body.email : '',
    country: typeof body.country === 'string' ? body.country : '',
    model: body.model ?? 'prism-1',
    finish: body.finish ?? 'spectrum',
    storage: body.storage ?? '256 GB',
    newsletter: Boolean(body.newsletter),
    website: typeof body.website === 'string' ? body.website : '',
  };
}

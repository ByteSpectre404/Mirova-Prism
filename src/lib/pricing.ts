import type { FinishId, ModelId, StorageOption } from '../content/brand';
import { PRICE_TABLE_LKR, STORAGE_BY_MODEL } from '../content/pricing';

export interface DeviceConfiguration {
  model: ModelId;
  finish: FinishId;
  storage: StorageOption;
}

export function getAvailableStorage(model: ModelId): readonly StorageOption[] {
  return STORAGE_BY_MODEL[model];
}

export function isStorageValidForModel(model: ModelId, storage: StorageOption): boolean {
  return STORAGE_BY_MODEL[model].includes(storage);
}

export function getNormalizedStorage(
  model: ModelId,
  preferredStorage: StorageOption
): StorageOption {
  const available = STORAGE_BY_MODEL[model];
  if (available.includes(preferredStorage)) {
    return preferredStorage;
  }
  if (preferredStorage === '256 GB') {
    return available[0] ?? '512 GB';
  }
  if (preferredStorage === '2 TB') {
    return available[available.length - 1] ?? '1 TB';
  }
  return available[0] ?? '512 GB';
}

export function getPriceLkr(model: ModelId, storage: StorageOption): number {
  const modelPrices = PRICE_TABLE_LKR[model];
  const price = modelPrices[storage];
  if (typeof price !== 'number') {
    throw new Error(`Unsupported storage "${storage}" for model "${model}"`);
  }
  return price;
}

export function formatLkr(amount: number): string {
  return new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0,
  }).format(amount);
}

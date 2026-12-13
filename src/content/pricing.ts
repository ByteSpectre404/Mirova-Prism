import type { ModelId, StorageOption } from './brand';

export const STORAGE_BY_MODEL: Record<ModelId, readonly StorageOption[]> = {
  'prism-1': ['256 GB', '512 GB', '1 TB'],
  'prism-1-max': ['512 GB', '1 TB', '2 TB'],
};

export const PRICE_TABLE_LKR: Record<ModelId, Partial<Record<StorageOption, number>>> = {
  'prism-1': {
    '256 GB': 269900,
    '512 GB': 299900,
    '1 TB': 359900,
  },
  'prism-1-max': {
    '512 GB': 359900,
    '1 TB': 419900,
    '2 TB': 509900,
  },
};

export const DEFAULT_CONFIG = {
  model: 'prism-1' as ModelId,
  finish: 'spectrum' as const,
  storage: '256 GB' as StorageOption,
};

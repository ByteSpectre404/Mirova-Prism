import { describe, expect, it } from 'vitest';
import {
  formatLkr,
  getAvailableStorage,
  getNormalizedStorage,
  getPriceLkr,
  isStorageValidForModel,
} from '../src/lib/pricing';

describe('pricing utilities', () => {
  it('returns valid storage tiers per model', () => {
    expect(getAvailableStorage('prism-1')).toEqual(['256 GB', '512 GB', '1 TB']);
    expect(getAvailableStorage('prism-1-max')).toEqual(['512 GB', '1 TB', '2 TB']);
  });

  it('validates model-specific storage options', () => {
    expect(isStorageValidForModel('prism-1', '256 GB')).toBe(true);
    expect(isStorageValidForModel('prism-1', '2 TB')).toBe(false);
    expect(isStorageValidForModel('prism-1-max', '256 GB')).toBe(false);
    expect(isStorageValidForModel('prism-1-max', '2 TB')).toBe(true);
  });

  it('normalizes storage when switching models', () => {
    expect(getNormalizedStorage('prism-1-max', '256 GB')).toBe('512 GB');
    expect(getNormalizedStorage('prism-1', '2 TB')).toBe('1 TB');
    expect(getNormalizedStorage('prism-1-max', '1 TB')).toBe('1 TB');
  });

  it('looks up and formats LKR prices', () => {
    expect(getPriceLkr('prism-1', '256 GB')).toBe(269900);
    expect(getPriceLkr('prism-1-max', '2 TB')).toBe(509900);
    expect(() => getPriceLkr('prism-1', '2 TB')).toThrow();
    expect(formatLkr(269900)).toContain('269,900');
  });
});
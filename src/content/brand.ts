export const BRAND = {
  company: 'Mirova',
  series: 'Prism',
  tagline: 'Every angle, a different color.',
  launchDateIso: '2027-01-21T10:00:00Z',
  launchDateShort: 'January 21',
  launchDateFull: 'January 21, 2027, 10:00 UTC',
  reservationPrefix: 'PR1',
} as const;

export type ModelId = 'prism-1' | 'prism-1-max';
export type FinishId = 'spectrum' | 'slate' | 'frost';
export type StorageOption = '256 GB' | '512 GB' | '1 TB' | '2 TB';

export interface DeviceModel {
  id: ModelId;
  name: string;
  screenSize: string;
  screenInches: number;
  dimensionsRatio: [number, number, number];
  summary: string;
}

export const MODELS: Record<ModelId, DeviceModel> = {
  'prism-1': {
    id: 'prism-1',
    name: 'Prism 1',
    screenSize: '6.7"',
    screenInches: 6.7,
    dimensionsRatio: [0.74, 1.54, 0.08],
    summary: '6.7" LTPO display, 5,500 mAh cell',
  },
  'prism-1-max': {
    id: 'prism-1-max',
    name: 'Prism 1 Max',
    screenSize: '6.9"',
    screenInches: 6.9,
    dimensionsRatio: [0.78, 1.62, 0.084],
    summary: '6.9" LTPO display, 10x lossless telephoto, 6,000 mAh cell',
  },
};

export interface FinishOption {
  id: FinishId;
  name: string;
  description: string;
  shaderIndex: number;
}

export const FINISHES: FinishOption[] = [
  {
    id: 'spectrum',
    name: 'Spectrum',
    description: 'Etched diffraction glass-ceramic with full-band light dispersion.',
    shaderIndex: 0,
  },
  {
    id: 'slate',
    name: 'Slate',
    description: 'Matte graphite ceramic with micro-grooved dark sheen.',
    shaderIndex: 1,
  },
  {
    id: 'frost',
    name: 'Frost',
    description: 'Pale etched glass with a restrained mineral shimmer.',
    shaderIndex: 2,
  },
];

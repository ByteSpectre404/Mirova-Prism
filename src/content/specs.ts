export interface ComparisonRow {
  id: string;
  label: string;
  prism1: string;
  prism1Max: string;
  differs: boolean;
}

export const COMPARE_ROWS: ComparisonRow[] = [
  {
    id: 'display',
    label: 'Display',
    prism1: '6.7" LTPO OLED, 1 to 144 Hz, 5,000 nits peak',
    prism1Max: '6.9" LTPO OLED, 1 to 144 Hz, 5,000 nits peak',
    differs: true,
  },
  {
    id: 'chip',
    label: 'Chip',
    prism1: 'Helix H1, 3 nm',
    prism1Max: 'Helix H1, 3 nm',
    differs: false,
  },
  {
    id: 'memory',
    label: 'Memory',
    prism1: '12 GB',
    prism1Max: '16 GB',
    differs: true,
  },
  {
    id: 'main-camera',
    label: 'Main camera',
    prism1: '50 MP, 1-inch sensor, variable aperture f/1.4 to f/4',
    prism1Max: '50 MP, 1-inch sensor, variable aperture f/1.4 to f/4',
    differs: false,
  },
  {
    id: 'ultra-wide',
    label: 'Ultra-wide',
    prism1: '48 MP, 120°',
    prism1Max: '48 MP, 120°',
    differs: false,
  },
  {
    id: 'telephoto',
    label: 'Telephoto',
    prism1: '50 MP periscope, 5x optical',
    prism1Max: '50 MP periscope, 5x optical, 10x lossless crop',
    differs: true,
  },
  {
    id: 'battery',
    label: 'Battery',
    prism1: '5,500 mAh, 100 W wired, 50 W wireless',
    prism1Max: '6,000 mAh, 100 W wired, 50 W wireless',
    differs: true,
  },
  {
    id: 'build',
    label: 'Build',
    prism1: 'Titanium frame, glass-ceramic back, IP68',
    prism1Max: 'Titanium frame, glass-ceramic back, IP68',
    differs: false,
  },
  {
    id: 'dimensions',
    label: 'Thickness / weight',
    prism1: '7.9 mm / 196 g',
    prism1Max: '8.2 mm / 218 g',
    differs: true,
  },
  {
    id: 'support',
    label: 'Software support',
    prism1: '7 years',
    prism1Max: '7 years',
    differs: false,
  },
  {
    id: 'price',
    label: 'Price (Sri Lanka)',
    prism1: '256 GB LKR 269,900, 512 GB LKR 299,900, 1 TB LKR 359,900',
    prism1Max: '512 GB LKR 359,900, 1 TB LKR 419,900, 2 TB LKR 509,900',
    differs: true,
  },
];

export interface SpecEntry {
  id: string;
  name: string;
  value: string;
}

export interface SpecGroup {
  id: string;
  title: string;
  entries: SpecEntry[];
}

export const SPEC_GROUPS: SpecGroup[] = [
  {
    id: 'optics-finish',
    title: 'Materials and optics',
    entries: [
      {
        id: 'spec-grating',
        name: 'Back panel',
        value:
          'Ion-exchanged glass-ceramic laser-etched with 1,200 grooves/mm (833 nm pitch) diffraction grating',
      },
      {
        id: 'spec-frame',
        name: 'Enclosure frame',
        value: 'Grade 5 bead-blasted titanium rail, 7.9 mm (Prism 1) or 8.2 mm (Prism 1 Max)',
      },
      {
        id: 'spec-camera-island',
        name: 'Camera housing',
        value: 'Sapphire-shielded milled titanium island with mechanical 6-blade iris ring',
      },
      {
        id: 'spec-ingress',
        name: 'Ingress protection',
        value: 'IP68 dust and water resistance (up to 6 meters for 30 minutes)',
      },
    ],
  },
  {
    id: 'display-panel',
    title: 'Display',
    entries: [
      {
        id: 'spec-panel-type',
        name: 'Panel architecture',
        value: 'LTPO OLED with micro-lens array, 1 Hz to 144 Hz adaptive refresh',
      },
      {
        id: 'spec-brightness',
        name: 'Luminance',
        value: '5,000 nits local peak (1% APL), 2,200 nits sustained outdoor high-brightness mode',
      },
      {
        id: 'spec-resolution',
        name: 'Resolution and density',
        value: 'Prism 1: 2800 × 1260 (458 ppi) · Prism 1 Max: 3000 × 1344 (478 ppi)',
      },
      {
        id: 'spec-pwm',
        name: 'Dimming',
        value: '2,880 Hz high-frequency PWM below 30% brightness',
      },
    ],
  },
  {
    id: 'camera-system',
    title: 'Camera system',
    entries: [
      {
        id: 'spec-main-lens',
        name: 'Main wide camera',
        value: '50 MP 1-inch stacked CMOS, 23 mm equivalent, 6-blade mechanical aperture f/1.4 to f/4, OIS',
      },
      {
        id: 'spec-ultrawide',
        name: 'Ultra-wide camera',
        value: '48 MP 1/1.8-inch sensor, 13 mm equivalent, 120° field of view, f/2.0, macro focus to 2 cm',
      },
      {
        id: 'spec-telephoto',
        name: 'Periscope telephoto',
        value:
          '50 MP f/2.6 folded prism optics, 5x optical (115 mm), 10x lossless sensor crop on Prism 1 Max',
      },
      {
        id: 'spec-video',
        name: 'Video recording',
        value: '4K up to 120 fps, 10-bit Log capture with hardware LUT preview',
      },
    ],
  },
  {
    id: 'silicon-power',
    title: 'Silicon and power',
    entries: [
      {
        id: 'spec-soc',
        name: 'Processor',
        value: 'Helix H1 built on 3 nm node, 8-core CPU, 12-core ray-capable GPU, 45 TOPS neural engine',
      },
      {
        id: 'spec-memory',
        name: 'Memory and storage',
        value: '12 GB LPDDR5X (Prism 1) or 16 GB LPDDR5X (Prism 1 Max), UFS 4.0 up to 2 TB',
      },
      {
        id: 'spec-cell',
        name: 'Battery cell',
        value: 'Silicon-carbon anode: 5,500 mAh (Prism 1) or 6,000 mAh (Prism 1 Max)',
      },
      {
        id: 'spec-charging',
        name: 'Charging',
        value: '100 W USB-PD PPS wired (0–70% in 19 min), 50 W Qi2 magnetic wireless',
      },
    ],
  },
  {
    id: 'connectivity-software',
    title: 'Connectivity and longevity',
    entries: [
      {
        id: 'spec-radios',
        name: 'Wireless',
        value: 'Sub-6 5G, Wi-Fi 7 (tri-band), Bluetooth 5.4, Ultra-Wideband, Dual active eSIM',
      },
      {
        id: 'spec-ports',
        name: 'Port',
        value: 'USB-C 3.2 Gen 2 (10 Gbps) with DisplayPort Alt Mode',
      },
      {
        id: 'spec-updates',
        name: 'Software commitment',
        value: '7 years of OS releases and security updates from launch',
      },
    ],
  },
];

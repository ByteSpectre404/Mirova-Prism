export const NAV_ITEMS = [
  { id: 'finish', label: 'Finish' },
  { id: 'lens', label: 'Camera' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'compare', label: 'Compare' },
  { id: 'specs', label: 'Specs' },
  { id: 'faq', label: 'Q&A' },
] as const;

export const HERO_COPY = {
  headlineLine1: 'Every angle,',
  headlineLine2: 'a different',
  headlineLine3: 'color.',
  subhead:
    "Prism is the first phone whose back changes color with the light you're standing in. Prism 1 and Prism 1 Max arrive January 21.",
  primaryCta: 'Reserve yours',
  secondaryCta: 'See the finish',
} as const;

export const FINISH_COPY = {
  title: '1,200 grooves per millimeter.',
  body: 'Nothing is painted. The glass-ceramic back is etched with 1,200 grooves per millimeter, the same structure that splits sunlight in a prism. Tilt the phone and the color moves.',
  magnifierButton: 'Inspect groove geometry',
  magnifierClose: 'Close macro view',
  magnifierCaption:
    'Simulated optical micrograph at 400×. Each ridge sits 833 nanometers apart, dispersing incident white light by angle.',
  callouts: [
    {
      id: 'grating',
      label: 'Diffraction grating',
      detail: '1,200 grooves/mm etched into glass-ceramic',
      specId: 'spec-grating',
    },
    {
      id: 'frame',
      label: 'Grade 5 titanium rail',
      detail: 'Bead-blasted matte contour at 7.9 mm thin',
      specId: 'spec-frame',
    },
    {
      id: 'island',
      label: 'Milled camera island',
      detail: 'Sapphire housing around the 1-inch sensor',
      specId: 'spec-camera-island',
    },
  ],
} as const;

export const LENS_COPY = {
  title: 'A real iris, inside a phone.',
  body: 'The main camera opens to f/1.4 for dim rooms and closes to f/4 when you want the whole scene sharp.',
  zoomLevels: [
    { factor: '0.6x', label: '13 mm ultra-wide', scale: 0.78 },
    { factor: '1x', label: '23 mm main 1-inch', scale: 1.0 },
    { factor: '3x', label: '70 mm sensor crop', scale: 1.45 },
    { factor: '5x', label: '115 mm periscope', scale: 1.95 },
    { factor: '10x', label: '230 mm lossless (Max)', scale: 2.55 },
  ],
  apertures: [
    { fStop: 1.4, label: 'f/1.4', note: 'Wide open · shallow field, 2.4× light', blurPx: 7 },
    { fStop: 2.0, label: 'f/2.0', note: 'Balanced street portrait', blurPx: 4 },
    { fStop: 2.8, label: 'f/2.8', note: 'Crisp subject and midground', blurPx: 1.8 },
    { fStop: 4.0, label: 'f/4.0', note: 'Closed down · front-to-back sharp', blurPx: 0 },
  ],
  scenes: [
    { id: 'rain', label: 'Rain street' },
    { id: 'harbor', label: 'Night harbor' },
    { id: 'courtyard', label: 'Courtyard' },
  ],
} as const;

export const DISPLAY_COPY = {
  title: 'Built for midday glare.',
  body: 'Outdoors is where screens fail. Prism peaks at 5,000 nits, so you can read it in direct sun without cupping your hand around it.',
  toggleIndoor: 'Step outside',
  toggleOutdoor: 'Step indoors',
  peakLabel: '5,000 nits peak luminance',
  conventionalLabel: 'Typical OLED (1,600 nits)',
  prismLabel: 'Prism LTPO (5,000 nits)',
} as const;

export const POWER_COPY = {
  title: 'Charge that outlasts the day.',
  body: '5,500 mAh in a silicon-carbon cell. Most people end the day with charge left over.',
  scrubberLabel: 'Time of day',
  typicalLabel: 'Typical flagship (4,400 mAh)',
  prismLabel: 'Prism 1 (5,500 mAh)',
} as const;

export const CONFIGURATOR_COPY = {
  title: 'Configure your Prism.',
  subtitle: 'Choose model, finish, and storage. Your configuration carries directly into your reservation.',
  modelLabel: 'Model',
  finishLabel: 'Finish',
  storageLabel: 'Storage',
  ctaLabel: 'Continue to reserve',
  noWebglNote: 'Interactive 2D material preview active.',
} as const;

export const COMPARE_COPY = {
  title: 'Prism 1 and Prism 1 Max.',
  diffToggleLabel: 'Show only differences',
  colSpec: 'Specification',
  colPrism1: 'Prism 1',
  colPrism1Max: 'Prism 1 Max',
} as const;

export const SPECS_COPY = {
  title: 'Full technical specifications.',
  searchPlaceholder: 'Filter specifications (e.g. titanium, f/1.4, 5,000)',
  searchLabel: 'Filter specifications',
  clearLabel: 'Clear filter',
  noResults: 'No specifications match that filter.',
} as const;

export const RESERVE_COPY = {
  title: 'Reserve yours.',
  subtitle: 'Reservations secure priority allocation ahead of the January 21 launch. No deposit is collected today.',
  countdownLabel: 'Time until launch',
  formNameLabel: 'Full name',
  formEmailLabel: 'Email address',
  formCountryLabel: 'Country or region',
  formNewsletterLabel: 'Send launch dispatch notes when Prism ships (optional)',
  submitLabel: 'Reserve yours',
  submittingLabel: 'Reserving...',
  errors: {
    nameEmpty: 'Enter your full name so we can print it on your reservation.',
    emailInvalid: 'Enter an email like name@example.com.',
    countryEmpty: 'Choose a country or region from the list.',
    serverFallback:
      "We couldn't reach the server, so we saved your reservation on this device. We'll sync it when you're back online.",
  },
  ticket: {
    heading: 'Reservation confirmed',
    copyButton: 'Copy number',
    copiedButton: 'Copied',
    downloadButton: 'Download ticket',
    newReservationButton: 'Make another reservation',
  },
} as const;

export const FOOTER_COPY = {
  note: 'Mirova and Prism are fictional hardware concepts built for demonstration. Specifications and pricing are illustrative.',
  regionNote: 'Sri Lanka · English (LKR)',
  links: [
    { label: 'Privacy notice', href: '#reserve' },
    { label: 'Hardware warranty', href: '#faq' },
    { label: 'Accessibility', href: '#top' },
    { label: 'Test 404 route', href: '/404' },
  ],
} as const;

export const NOT_FOUND_COPY = {
  title: 'Nothing reflects here.',
  body: 'The page you asked for does not exist on this site. Return to the Prism launch page to explore the device or check your reservation.',
  cta: 'Back to Prism',
} as const;

export const COUNTRIES = [
  'Sri Lanka',
  'United States',
  'United Kingdom',
  'Canada',
  'Germany',
  'France',
  'Japan',
  'Singapore',
  'Australia',
  'Netherlands',
  'Sweden',
  'Switzerland',
  'South Korea',
  'India',
  'Brazil',
  'Mexico',
  'Spain',
  'Italy',
  'Ireland',
  'New Zealand',
  'Norway',
] as const;

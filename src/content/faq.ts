export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_TITLE = 'Q&A';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'shipping',
    question: 'When do Prism 1 and Prism 1 Max begin shipping?',
    answer:
      'Priority reservation orders open for checkout on January 21, 2027 at 10:00 UTC. First batches ship within five business days across Sri Lanka, North America, Europe, Japan, and Singapore.',
  },
  {
    id: 'trade-in',
    question: 'Can I trade in an existing phone toward a reservation?',
    answer:
      'Yes. When reservations convert to orders on January 21, you can attach an eligible smartphone for instant credit between LKR 42,000 and LKR 186,000 after inspection.',
  },
  {
    id: 'esim',
    question: 'Does Prism include a physical SIM tray or eSIM only?',
    answer:
      'Both models ship with dual active eSIM worldwide and include a single nano-SIM tray in regions outside the United States.',
  },
  {
    id: 'repairability',
    question: 'How easy is it to replace the battery or back glass?',
    answer:
      'The glass-ceramic back panel opens independently from the display using standard Torx fasteners and a low-temperature pull-tab adhesive, with replacement parts stocked for seven years.',
  },
  {
    id: 'software-support',
    question: 'How long will Mirova supply OS and security updates?',
    answer:
      'Prism 1 and Prism 1 Max are guaranteed seven years of full OS upgrades and monthly security patches from the January 2027 release date.',
  },
];
